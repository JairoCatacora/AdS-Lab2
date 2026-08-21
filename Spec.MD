# Lab 02

## Summary

Lea$e is a cloud-native heavy machinery and equipment leasing platform that helps close the liquidity gap for small, medium, and large companies (SMEs and Corporates) by making it easier for them to acquire the machinery required for their projects without tying up working capital. Through an event-driven architecture and serverless microservices, Lea$e automates credit evaluation, the issuance of purchase orders to suppliers, installment collection, and the final transfer of asset ownership.

## Problem

In Peru, companies in capital-intensive sectors (construction, mining, agriculture, logistics) face critical financial barriers:

- Cash flow mismatch: Clients pay at the end of projects or by milestone, preventing the contracting company from purchasing machines upfront.
- High capital costs: Direct purchase requires a large, immediate cash outlay.
- Slow and inflexible approvals: Traditional bank leasing takes weeks due to manual paperwork and non-digitized risk assessment.
- Disconnection from Suppliers: Machinery suppliers lack a digital, integrated channel to close financed sales immediately.

## Objective

Design and implement a decoupled, scalable, event-based software architecture that automates the complete lifecycle of financial leasing:

- Reduce evaluation times: Cut the credit approval SLA from weeks to under 24 hours.
- Connect the ecosystem: Integrate Clients, Suppliers, and Credit Analysts into the digital platform.
- Ensure traceability and compliance: Guarantee tracking of purchase orders, delivery certificates, payment schedules, and legal transfer of ownership.
- Develop a POC: Implement an executable Happy Path covering the 6 stages of leasing.

## Out of Scope

- Physical transport logistics, dispatch, and technical maintenance of machinery (direct responsibility of the Supplier).
- Direct subscription and claims management for insurance policies (handled by partner insurers).
- Auction or resale in the secondary market of machinery repossessed for non-payment.
- B2C financing to natural persons (exclusive focus on B2B legal entities).

## Key Product Concepts

- Financial Leasing: A contract through which Lea$e acquires a machine from a Supplier to grant its use to a client Company in exchange for periodic installment payments.
- 6-Step Happy Path:
  - Machinery Request: Company $\rightarrow$ Supplier.
  - Financing Request: Company $\rightarrow$ Lea$e$.
  - Machinery Purchase: Lea$e \rightarrow$ Supplier.
  - Machinery Delivery: Supplier $\rightarrow$ Company.
  - Installment Payment: Company $\rightarrow$ Lea$e$.
  - Purchase Option: Company $\rightarrow$ Lea$e$ (Ownership transfer).
  - Purchase Option: Final agreed payment at the end of the installment contract that grants legal ownership of the asset to the client.
- Event-Driven Architecture: System state changes communicated asynchronously via an event bus.

## Users and Their Needs

- [Pedro.MD](Pedro.MD)
- [Carlos.MD](Carlos.MD)
- [Julia.MD](Julia.MD)

## Key Product Decisions

- Serverless Architecture on AWS: Use of API Gateway, AWS Lambda, and DynamoDB to reduce operating costs, scale automatically, and pay only for usage.
- Decoupling with an Event Bus: Implementation of AWS EventBridge (lease-events) to communicate the Requests, Risk, Purchasing, and Payments microservices.
- Notification Resilience: Fan-Out pattern with AWS SQS and AWS SES, backed by a Dead Letter Queue (DLQ) to guarantee delivery of institutional emails.
- Scheduled Billing Engine: EventBridge Scheduler running daily/monthly cronjobs for installment generation and collection alerts.
- Secure Document Management: Use of Amazon S3 with pre-signed URLs for the secure upload of invoices, contracts, and asset receipt certificates.

## Expected User Experience

- Client Portal: Web application where the company requests the lease, checks its credit Scoring, digitally accepts the contract, and pays its installments.
- Supplier Portal: Panel where the seller receives the purchase order, confirms machinery delivery, and attaches physical/digital evidence.
- Analyst Workstation: Administrative dashboard for risk approval, portfolio monitoring, and issuance of ownership titles.

## Main Flows

```mermaid
sequenceDiagram
    actor E as Client Company
    participant S as Lea$e System
    actor P as Supplier

    E->>S: 1. Requests Financing
    S->>S: 2. Evaluates Risk and Approves
    S->>P: 3. Issues Purchase Order
    P->>E: 4. Delivers Machinery
    E->>S: 5. Pays Periodic Installments
    E->>S: 6. Pays Purchase Option
    S->>E: 7. Transfers Ownership
```

Request and Evaluation: The Client enters the RUC and machinery details. Lea$e's rules engine approves the terms.

Acquisition and Dispatch: Lea$e purchases the equipment from the Supplier. The Supplier delivers the machine to the Client and uploads the Certificate to S3.

Service and Closing: The Client pays the monthly installments. At the end, it pays the purchase option and receives the transfer of ownership.

## Scope by Stage
- Stage 1: MVP / POC (Current Scope)
  - Full implementation of the executable 6-step Happy Path.
  - Core microservices: Requests, Credit, Purchasing, Payments, and Notifications.
  - Integration with EventBridge, DynamoDB, S3, SQS, and SES with simulated scoring data.
- Stage 2: External Integration
  - Direct API connection to SUNAT and Credit Bureaus (Equifax / Sentinel).
  - Legally binding digital contract signing (Firma Perú / Onfido).
- Stage 3: Telemetry and IoT - Integration of GPS and IoT in the machines for real-time usage monitoring and preventive remote lockout for delinquency.

## Acceptance Criteria
- Happy Path Execution: The system successfully processes a request from initial registration, evaluation, order generation, delivery confirmation, installment payment, through to the transfer of ownership.
- Efficient API Response: REST requests (API Gateway + Lambda) respond in $< 200\text{ ms}$.
- Fault Tolerance: Notification errors do not halt financial transactions and are redirected to the DLQ.
- Persistence and Integrity: All events are audited in DynamoDB and published on the corresponding EventBus.
