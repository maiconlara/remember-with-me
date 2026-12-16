const POPUP_CLOSED_ERROR_CODES = ["auth/popup-closed-by-user", "auth/cancelled-popup-request"];
const POPUP_BLOCKED_ERROR_CODE = "auth/popup-blocked";
const SIGN_IN_EXPIRED_ERROR_CODE = "auth/requires-recent-login";

const CONNECTION_ERROR_MESSAGE =
    "Esta página não conseguiu se conectar. Confira a internet e abra de novo, ou faça o pedido por e-mail.";
const POPUP_BLOCKED_MESSAGE =
    "O navegador bloqueou a janela do Google. Libere os pop-ups desta página e tente de novo.";
const SIGN_IN_ERROR_MESSAGE = "Não deu para entrar agora. Confira a internet e tente de novo.";
const SIGN_IN_EXPIRED_MESSAGE = "Passou muito tempo desde que você entrou. Entre de novo para terminar de apagar.";
const DELETION_ERROR_MESSAGE = "Não deu para apagar agora. Confira a internet e tente de novo.";

/**
 * Runs the steps of the account deletion card: sign in, confirm and done.
 *
 * @param card - Element with one `data-step` section per step.
 * @param connectToPlayerAccounts - Gives access to the accounts of the game.
 */
export const startAccountDeletion = async (card, connectToPlayerAccounts) => {
    const errorMessage = card.querySelector("[data-error]");
    const getButton = (action) => card.querySelector(`[data-action="${action}"]`);
    const signInButton = getButton("sign-in");
    const deleteButton = getButton("delete");
    const cancelButton = getButton("cancel");

    const showError = (message) => {
        errorMessage.textContent = message;
        errorMessage.hidden = false;
    };

    const hideError = () => {
        errorMessage.hidden = true;
    };

    const showStep = (stepName) => {
        hideError();
        card.querySelectorAll("[data-step]").forEach((step) => {
            step.hidden = step.dataset.step !== stepName;
        });
        card.querySelector(`[data-step="${stepName}"] h2`).focus();
    };

    const showAccountEmail = (email) => {
        card.querySelectorAll("[data-account-email]").forEach((element) => {
            element.textContent = email ?? "que você escolheu";
        });
    };

    const runWithBusyButtons = async (buttons, task) => {
        hideError();
        buttons.forEach((button) => (button.disabled = true));
        try {
            await task();
        } finally {
            buttons.forEach((button) => (button.disabled = false));
        }
    };

    let playerAccounts;
    try {
        playerAccounts = await connectToPlayerAccounts();
    } catch {
        showError(CONNECTION_ERROR_MESSAGE);
        return;
    }

    const signIn = async () => {
        try {
            const { hasPlayerAccount, email } = await playerAccounts.signInToPlayerAccount();
            showAccountEmail(email);
            showStep(hasPlayerAccount ? "confirm" : "no-account");
        } catch (error) {
            if (POPUP_CLOSED_ERROR_CODES.includes(error.code)) return;
            showError(error.code === POPUP_BLOCKED_ERROR_CODE ? POPUP_BLOCKED_MESSAGE : SIGN_IN_ERROR_MESSAGE);
        }
    };

    const deleteAccount = async () => {
        deleteButton.textContent = "Apagando...";
        try {
            await playerAccounts.deletePlayerAccount();
            showStep("deleted");
        } catch (error) {
            if (error.code === SIGN_IN_EXPIRED_ERROR_CODE) {
                showStep("sign-in");
                showError(SIGN_IN_EXPIRED_MESSAGE);
                return;
            }
            showError(DELETION_ERROR_MESSAGE);
        } finally {
            deleteButton.textContent = "Apagar minha conta";
        }
    };

    const cancelDeletion = async () => {
        await playerAccounts.signOutOfPlayerAccount();
        showStep("sign-in");
    };

    signInButton.addEventListener("click", () => runWithBusyButtons([signInButton], signIn));
    deleteButton.addEventListener("click", () => runWithBusyButtons([deleteButton, cancelButton], deleteAccount));
    cancelButton.addEventListener("click", () => runWithBusyButtons([deleteButton, cancelButton], cancelDeletion));
    getButton("restart").addEventListener("click", () => showStep("sign-in"));
    signInButton.disabled = false;
};
