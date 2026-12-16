import { startAccountDeletion } from "./account-deletion.js";
import { connectToPlayerAccounts } from "./player-accounts.js";

startAccountDeletion(document.getElementById("account-deletion"), connectToPlayerAccounts);
