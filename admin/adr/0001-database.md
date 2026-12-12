# 0001 Database

| Attribute | Value                                |
| --------- | ------------------------------------ |
| Date      | `2026-11-08`                         |
| Status    | Approved                             |
| Deciders  | Noah, Jiawei                         |

## Context

The university needs a way to track the metrics regarding the services we provide to see our value and maintain our contract. The CSO program also needs to track lockout discrepencies to send to the university for student account billing and police department record keeping. Our program currently uses Google Sheets for shift info and billing metrics.

## Decision

We will use Supabase for our backing database to store lockout discrepency metadata, and use Google Sheets to store/display exported data from Supabase for administrative view.

## Consequences

### Positives

- Faster data manipulation, storing, and retrieval
- Stronger schema design support and storage capabilities
- Google Sheets still used for user friendly and display advantages

### Negatives/tradeoffs

- More complex to integrate
- Longer pipeline for displaying metrics and visuals

### Follow-up

- 