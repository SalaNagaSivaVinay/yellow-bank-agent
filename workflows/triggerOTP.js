export function triggerOTP(phone, dob) {
  const otps = ["1234", "5678", "7889", "1209"];
  const otp = otps[Math.floor(Math.random() * otps.length)];

  return {
    status: "OTP_SENT",
    otp
  };
}
