# CHRONOR™ Free Cloud Starter

GitHub-ready, cloud-deployable workforce **prototype**. Node.js/Express, vanilla responsive UI, PostgreSQL (Neon Free), Render free web service. No Azure.

## Project structure

```text
public/                  Responsive CHRONOR website
server/index.js           Node/Express API
 database/schema.sql      Tables for employees, clients, shifts, punches, PTO
 database/init.js         Creates schema and initial admin
.github/workflows/ci.yml  GitHub Actions checks
tests/                    Basic file checks
docs/                     Deployment and security notes
render.yaml               Render deployment definition
.env.example              Placeholder environment variables
.gitignore                Excludes credentials
package.json              Commands and dependencies
```

## Local setup

1. Install Node 20+ and use Neon Free PostgreSQL or your own PostgreSQL.
2. `npm install`
3. Copy `.env.example` to `.env` and replace values with your database URL and secure admin credentials; JWT_SECRET should be at least 32 characters.
4. `npm run db:init`
5. `npm start`; open http://localhost:3000.

## Put on GitHub

Create a new empty **private** GitHub repository and upload this folder's contents, preserving hidden files. Or run:

```bash
git init
git add .
git commit -m "Initial CHRONOR cloud prototype"
git branch -M main
git remote add origin YOUR_PRIVATE_GITHUB_REPOSITORY_URL
git push -u origin main
```

Then see [deployment instructions](docs/DEPLOY.md).

## Warning

Demonstration only. Do not use real payroll, identity, or employee GPS data. Security controls and employment-law calculations are incomplete. The included CI checks are syntax/structure only, not security/integration tests.
