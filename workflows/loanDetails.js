import details from "../mock-api/loanDetails.json" assert { type: "json" };

export function getLoanDetails(accountId) {
  return details[accountId];
}
