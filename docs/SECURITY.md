# Prototype limitations

Not production ready. Before use with employee data, implement:
- Current database-backed permission checks and hardened multi-tenant authorization/foreign keys.
- CSRF protection, MFA, password resets, invites, token revocation, restrictive CSP and rate limits.
- Client-site assignments; current demo lets any signed-in employee select any client site when clocking in.
- Defenses against device-location spoofing; accurate location alone does not prove attendance.
- Privacy policies, GPS data minimization, retention, encryption and backups.
- Workweek-specific overtime (1.5x), breaks, timezones, labor-law rules and payroll reconciliation.
- Full onboarding document handling, audit logs, automated security and database integration tests.

Use fictional data only while prototyping.
