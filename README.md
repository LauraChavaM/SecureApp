# SecureApp

The hardened version of [VulnerableApp](https://github.com/LauraChavaM/VulnerableApp), built for a Cybersecurity and Cyberdefense course. It keeps the same features and fixes three OWASP Top 10 flaws.

**Stack:** React (Vite), Node.js/Express, MySQL 8, bcrypt, Docker Compose. The interface and code comments are in Spanish.

## Run it

```bash
git clone https://github.com/LauraChavaM/SecureApp.git
cd SecureApp
docker compose up --build
```

- Frontend: http://localhost:5174
- API: http://localhost:4001

The ports differ from VulnerableApp, so both can run side by side. Test users are `admin` / `SuperAdmin123!` and `juan` / `juan123`, stored as bcrypt hashes. `docker compose down -v` resets the database.

## Fixes

| Flaw | OWASP Top 10:2025 | Fix | Same attack now |
|---|---|---|---|
| SQL injection | A05 Injection | Parameterized query; password checked against a bcrypt hash | `' OR 1=1 #` is rejected (401) |
| Command injection | A05 Injection | `execFile` without a shell, plus an allow-list of host characters | `127.0.0.1; id` is rejected (400) |
| Path traversal | A01 Broken Access Control | Only bare file names accepted, and the path must stay inside `logs/` | `../server.js` is rejected (400) |

Login also returns generic errors and never sends back the password.

## Not covered

This is a course exercise, not production code. The ping and log endpoints need no authentication, CORS is open to any origin, the app connects to MySQL as root, and there is no rate limiting.
