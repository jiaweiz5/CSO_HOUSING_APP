# 0003 CSO Login

| Attribute | Value                                |
| --------- | ------------------------------------ |
| Date      | `2026-12-11`                         |
| Status    | Approved                             |
| Deciders  | Noah, Jiawei                         |

## Context

Our current sign-in form web app uses our program's official roster to verify login credentials, using badge number as the sign in method. The housing app also requires CSO login, but the website and login is also available to the public, so it must be secure.

## Decision

We will use the same CSO roster to verfiy credentials, but instead use each officers documented phone number as the credential. This prevents users from guessing CSO login via known info like name or badge number, and prevents password guessing due to a longer code.

## Consequences

### Positives

- More secure login and prevents password guessing
- Simplifies interface to still have CSO login on same web app page

### Negatives/tradeoffs

- More friction for CSO users when logging in
- Slightly more difficult to implement

### Follow-up

- 