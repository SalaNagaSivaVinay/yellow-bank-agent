import rawData from "../mock-api/getLoanAccountsRaw.json" assert { type: "json" };
import { projectLoanAccounts } from "../utils/projection.js";

export function getLoanAccounts() {
  return projectLoanAccounts(rawData.loanAccounts);
}
