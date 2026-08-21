# User Profile: Pedro (Client Company / Applicant)

## General Information
- Name: Pedro Espinoza
- Position: Operations and Finance Manager
- Company: Constructora S.A
- Sector: Construction and Infrastructure in Peru

## Profile and Context
He manages the machinery budgets for public and private tender projects. His company typically wins tenders with execution terms of 12 to 36 months. The main problem is that construction contracts pay him against monthly valuations or upon completing milestones, but he needs to deploy excavators, dump trucks, and front loaders from the start.

## Pain Points
- Lack of liquidity: Buying the machinery outright would deplete the working capital needed for payroll and project supplies.
- Slow bank evaluations: Traditional banks take between 3 and 6 weeks to process a leasing request, causing him to miss the project's contractual deadlines.
- Lack of visibility: He doesn't know what stage his credit evaluation is at or when the machine will be dispatched to the site.
- Complex in-person procedures: Time lost on notarial signatures and physical exchange of evaluation documents.

## Needs and User Story
Request digital financing for heavy machinery by entering my company's RUC and the supplier's quote, in order to obtain leasing approval in under 24 hours and deploy the equipment to the site on time without freezing my working capital.

## Interaction Flow with Lea$e
- Authentication: Logs into the Lea$e Web Portal via Amazon Cognito.
- Leasing Request: Enters the company's RUC, uploads the machinery quote issued by the supplier, and specifies the desired term.
- Signature and Confirmation: Receives an approval notification, reviews the installment amortization table, and accepts the contract.
- Payment and Control: Pays the monthly installments through the portal and, upon completing the contract, exercises the purchase option to receive the legal transfer of the machine.

## User Acceptance Criteria
- The platform allows him to attach documents in PDF/image format via pre-signed S3 URLs quickly and securely.
- He can check the status of his request in real time (Under Evaluation, Approved, Order Issued, Equipment Delivered, and other statuses).
- He receives automatic email notifications (via SES) with every status change of his lease.
