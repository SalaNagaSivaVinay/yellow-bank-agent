import { resetAuthSlots } from "./utils/resetSlots.js";


export function languageGuard(userMessage) {
  const englishRegex = /^[A-Za-z0-9\s.,?!'"]+$/;
  if (!englishRegex.test(userMessage)) {
    return {
      blocked: true,
      message: "Sorry, I can assist only in English."
    };
  }
  return { blocked: false };
}


export function handleUserCorrection(message, context) {
  if (
    message.includes("old number") ||
    message.includes("different number")
  ) {
    resetAuthSlots(context);
    context.intent = "VIEW_LOAN_DETAILS";
    return {
      restart: true,
      message: "Sure. Let's restart. Please enter your registered phone number."
    };
  }
}
