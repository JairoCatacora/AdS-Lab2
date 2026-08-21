# User Profile: Julia (Credit and Risk Analyst at Lea$e)

## General Information
- Name: Julia Ramos
- Position: Senior Credit Risk and Operations Analyst
- Company: Lea$e Company
- Sector: Financial Leasing

## Profile and Context
She analyzes the financial health of applicant companies, calculates the credit scoring, validates that the machinery has adequate resale value, and authorizes leasing operations. She seeks to minimize the portfolio's default rate while maintaining a response time (SLA) of under 24 hours.

## Pain Points
- Manual risk analysis: Time lost manually checking multiple platforms (SUNAT, credit bureaus, Infocorp).
- Lack of payment traceability: Inefficiency in identifying which clients are up to date and which have overdue installments.
- Difficulty in contractual closing: Complex processes to issue the property transfer letters at the end of the lease.

## Needs and User Story
Have an automated risk evaluation engine and a unified control dashboard, in order to make credit approval decisions in minutes, monitor installment collection, and manage the transfer of ownership when the contract expires.

## Interaction Flow with Lea$e
- Request Evaluation: Reviews incoming requests in the Analyst Workstation with the scoring automatically pre-calculated by the evaluation service.
- Approval or Rejection: Approves the request or adjusts the rate/initial installment according to the client's profile.
- Portfolio Monitoring: Monitors installment payment events executed by the scheduled collections engine (EventBridge Scheduler).
- Ownership Transfer: Validates the payment of the residual value (purchase option) and authorizes the issuance of the legal transfer of ownership certificate.

## User Acceptance Criteria
- She can see the simulated credit history, RUC, and financial details of the client in a single view.
- Upon approving the financing, the system automatically publishes the FinanciamientoAprobado event on EventBridge.
- The system transparently tracks installment compliance and enables the purchase option only when the outstanding balance is zero.
