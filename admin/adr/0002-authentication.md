# 0002 Authentication

| Attribute | Value                                |
| --------- | ------------------------------------ |
| Date      | `2026-11-18`                         |
| Status    | Approved                             |
| Deciders  | Noah, Jiawei                         |

## Context

Grad housing residents aren't just students, but can also be undergraduates, family members, subleases, etc, that may also need lockout services. Because of this, we are unable to use UCSD SSO as a login method and can't distinugish between user groups. How do we incorporate authentication to the app while also preventing spam and server load?

## Decision

We will allow all users to use the website, but use Supabase email-passwordless authentication and Brevo as a verification checkpoint. This acts as a way to limit spam and requests rather than incorporate real authentication.

## Consequences

### Positives

- Simple solution for authentication
- Free API use given predicted usage rates
- Straightforward login and use for all users

### Negatives/tradeoffs

- Risk of server overload due to all users having access to website
- Must deploy strict rate limiting and spam prevention

### Follow-up

- Univserity is already looking to expand our services to undergraduate housing as well. This could make UCSD SSO more useful if web app is approved, but currently reasserts need for app access across all user types.