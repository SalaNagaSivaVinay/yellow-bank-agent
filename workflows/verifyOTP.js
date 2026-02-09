export function verifyOTP(userOTP, actualOTP, attempts) {
  if (attempts >= 3) {
    return { locked: true, error: "Maximum attempts exceeded" };
  }
  if (userOTP === actualOTP) {
    return { verified: true };
  }
  return { verified: false };
}
