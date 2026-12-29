# Synthetic CS90 Healthcare Claims – Business Rule Catalogue

| Rule ID | Business rule | Program | Demo behaviour |
|---|---|---|---|
| BR-001 | Member must be active | VALMEM | Status `A` is eligible |
| BR-002 | Provider must be active/approved | VALPROV | Status `A` is valid |
| BR-003 | Claim amount must be positive | VALCLM | Amount must be greater than zero |
| BR-004 | Claim amount must not exceed demo ceiling | VALCLM | Amount must not exceed 50,000 |
| BR-005 | Deductible is subtracted before plan payment | CALCBEN | Eligible amount = gross less deductible, minimum zero |
| BR-006 | Member copay is applied | CALCBEN | Plan payment = eligible amount × (1 − copay rate) |
| BR-007 | Copay rate must be between zero and one | CALCBEN | Invalid rate results in zero payable amount |
| BR-008 | Claim requires active member, valid provider and valid amount | ADJCLM | Otherwise rejected |
| BR-009 | Non-positive payable amount is not approved | ADJCLM | Rejected with reason |
| BR-010 | Claim outcome includes a reason | ADJCLM | Returns approval/rejection explanation |

These are portfolio demonstration rules, not verified CS90 Kernel production rules. Replace them with rules confirmed from approved requirements, source code, data definitions and observed runtime behaviour.
