# Yellow Bank GenAI Banking Agent

## Overview
This project implements a GenAI-powered Banking Agent for **Yellow Bank**.  
The agent allows authenticated users to securely view their loan details using a multi-step conversational flow with OTP verification, token-optimized workflows, Dynamic Rich Media (DRM), and a Customer Satisfaction (CSAT) agent.

The solution is designed as per the assignment requirements with a strong focus on:
- Secure authentication
- Multi-step API workflows
- Token optimization
- Edge case handling
- English-only conversation enforcement

---

## Objective
To design a **System Prompt** and **Interaction Logic** for a GenAI Banking Agent that:
- Authenticates users using Phone Number, DOB, and OTP
- Retrieves loan accounts and loan details
- Optimizes token usage using a projection (middle-man) strategy
- Displays responses using Dynamic Rich Media
- Collects customer feedback using a CSAT agent

---

## Bot Language Restriction
- The agent **only supports English**.
- If the user attempts to communicate in any other language, the agent politely declines and informs the user that it operates only in English.

---

## High-Level Conversation Flow

1. User requests to view loan details.
2. Agent detects intent: `VIEW_LOAN_DETAILS`.
3. Agent collects:
   - Registered Phone Number
   - Date of Birth (DOB)
4. Agent triggers OTP workflow.
5. User enters OTP.
6. OTP is verified successfully.
7. Agent retrieves loan account IDs using a token-optimized workflow.
8. Loan accounts are displayed as Dynamic Rich Media cards.
9. User selects a loan account ID.
10. Agent retrieves and displays loan account details.
11. User is redirected to a CSAT agent for feedback.

---

## Authentication Flow

- Phone Number and DOB are mandatory.
- OTP values are mock-generated (one of: `1234`, `5678`, `7889`, `1209`).
- OTP verification allows a maximum of 3 attempts.
- On failure, appropriate error messages are shown.

---

## Edge Case Handling

### User Wants to Change Phone Number
If the user says:
- “That’s my old number”
- “I want to check for a different number”

The agent:
1. Clears authentication slots (Phone Number, DOB).
2. Retains the original intent (`VIEW_LOAN_DETAILS`).
3. Restarts the authentication flow without skipping steps.

---

## Failure Scenarios Handled
- Invalid phone number
- Incorrect OTP
- Maximum OTP attempts exceeded
- Mock API failures

---

## Token Optimization Strategy (Critical Requirement)

The `getLoanAccounts` API returns a **large JSON response** containing many internal and non-user-facing fields.

### Solution:
A **Projection / Middle-man Layer** is implemented to ensure that only required fields are passed to the LLM.

### Fields passed to LLM:
- Loan Account ID
- Type of Loan
- Tenure

This approach:
- Reduces token usage
- Improves performance
- Prevents hallucinations

---

## Dynamic Rich Media (DRM)

### Loan Accounts DRM
- Displays loan accounts as interactive cards
- Each card contains:
  - Loan Account ID
  - Loan Type
  - Tenure
- The selected Loan Account ID is sent in the `message` value of the button

### Loan Details DRM
- Displays loan details using quick replies:
  - Tenure
  - Interest Rate
  - Principal Pending
  - Interest Pending
  - Nominee
- Includes a **“Rate our chat”** button that redirects to the CSAT agent

---

## CSAT Agent
A separate CSAT agent collects:
- Rating: Good / Average / Bad
- Optional user feedback

The feedback is recorded for quality and service improvement.

---

## Project Folder Structure

yellow-bank-agent/
│
├─ system-prompt/
│ └─ systemPrompt.txt
│
├─ workflows/
│ ├─ triggerOTP.js
│ ├─ verifyOTP.js
│ ├─ getLoanAccounts.js
│ └─ loanDetails.js
│
├─ drm/
│ ├─ getLoanAccounts.drm.json
│ └─ loanDetails.drm.json
│
├─ csat-agent/
│ └─ csatAgent.js
│
├─ utils/
│ ├─ projection.js
│ └─ resetSlots.js
│
├─ mock-api/
│ ├─ triggerOTP.json
│ ├─ verifyOTPSuccess.json
│ ├─ verifyOTPFail.json
│ ├─ getLoanAccountsRaw.json
│ └─ loanDetails.json
│
├─ index.js
└─ README.md


---

## Mock APIs
Mock APIs are designed to simulate backend behavior and can be deployed using **Beeceptor**:
- OTP Trigger API
- OTP Verification API
- Get Loan Accounts API
- Get Loan Details API

This removes backend dependency and enables easy testing.

---

## Assignment Submission Instructions

1. **Share Bot Access**  
   Grant access to the created bot for review to the following individuals  
   (refer to the yellow.ai documentation for detailed steps):
   - Manasvi Sharma
   - Kushagra Shrivastava

2. **Rename the Bot**  
   Rename the bot using the following format:


---

Sala Naga Siva Vinay Yellow Bank Agent

## Conclusion
This project demonstrates a complete GenAI Banking Agent solution with secure authentication, token-efficient workflows, dynamic UI rendering, and robust edge case handling, fully aligned with Yellow.ai platform capabilities and assignment requirements.
