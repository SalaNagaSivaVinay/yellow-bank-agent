export function projectLoanAccounts(rawAccounts) {
  return rawAccounts.map(acc => ({
    loanAccountId: acc.loanAccountId,
    loanType: acc.loanType,
    tenure: acc.tenure
  }));
}
