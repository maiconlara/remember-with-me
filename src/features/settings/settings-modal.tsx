import { useState } from "react";

import { GameModal } from "@/shared/components";
import { useCloseModalScreen } from "@/shared/hooks";

import { CreditsPanel } from "./credits-panel";
import { ResetGamePanel } from "./reset-game-panel";
import { SettingsPanel } from "./settings-panel";

type TSettingsPanelId = "settings" | "credits" | "reset";

/**
 * Settings window shown over a main screen. The credits and the question before
 * erasing the game take the place of the settings inside the same window, and
 * closing them goes back to the settings.
 */
export const SettingsModal = () => {
    const closeSettings = useCloseModalScreen();
    const [shownPanel, setShownPanel] = useState<TSettingsPanelId>("settings");

    const showSettings = () => setShownPanel("settings");

    if (shownPanel === "credits") {
        return (
            <GameModal key={shownPanel} title="Créditos" onClose={showSettings} closeLabel="Voltar aos ajustes">
                <CreditsPanel onBack={showSettings} />
            </GameModal>
        );
    }

    if (shownPanel === "reset") {
        return (
            <GameModal key={shownPanel} title="Zerar jogo?" onClose={showSettings} closeLabel="Voltar aos ajustes">
                <ResetGamePanel onBack={showSettings} />
            </GameModal>
        );
    }

    return (
        <GameModal key={shownPanel} title="Ajustes" onClose={closeSettings} closeLabel="Fechar ajustes">
            <SettingsPanel onShowCredits={() => setShownPanel("credits")} onShowReset={() => setShownPanel("reset")} />
        </GameModal>
    );
};
