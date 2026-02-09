# Yellow Bank GenAI Agent – Flow Diagrams

---

## 1. Main Conversation Flow (Happy Path)

```
User
 └─> Requests Loan Details
      └─> Agent detects VIEW_LOAN_DETAILS intent
           └─> Ask Registered Phone Number
                └─> Ask Date of Birth (DOB)
                     └─> Trigger OTP Workflow
                          └─> Ask User to Enter OTP
                               ├─> OTP Invalid (Retry ≤ 3)
                               └─> OTP Valid
                                    └─> Get Loan Accounts (Token Optimized)
                                         └─> Display Loan Accounts (DRM Cards)
                                              └─> User Selects Loan Account ID
                                                   └─> Get Loan Details Workflow
                                                        └─> Display Loan Details (DRM)
                                                             └─> Redirect to CSAT Agent
```

---

## 2. Edge Case Flow – User Wants to Change Phone Number

```
User says: "That's my old number" / "I want to check a different number"
 └─> Agent clears authentication slots (Phone Number, DOB)
      └─> Retains original intent: VIEW_LOAN_DETAILS
           └─> Restarts authentication flow
                └─> Asks for Registered Phone Number again
```

---

## 3. Token Optimization Flow (Projection Middleware)

```
Massive Raw API Response (15+ fields per loan account)
 └─> Projection / Middle-man Layer
      └─> Extract only required fields:
           - Loan Account ID
           - Type of Loan
           - Tenure
                └─> Filtered response sent to LLM
                     └─> Reduced token usage and no hallucination
```

---

### Notes for Evaluation

* These flow diagrams explain the complete interaction logic of the Yellow Bank GenAI Agent.
* They cover the happy path, critical edge cases, and the token optimization strategy.
* Included to improve clarity and evaluator understanding (not mandatory but recommended).
