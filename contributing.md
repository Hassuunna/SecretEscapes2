🚀 Orchestration Prompt for Coding Agent

You are to set up a full-stack boilerplate project with the following requirements:

📂 Repository & Git Workflow

Initialize a new git repository.

add .gitignore to add the unwanted files like node modules folder and env files

Create a main (or master) branch as the protected base.

Set up Husky + Commitlint + Lint-staged with the following rules:

Conventional commits (feat:, fix:, chore:, etc.)

Run eslint --fix and prettier --write before commit.

Commit each setup step in a clean history.


Branching & Commit Strategy

Default branch: main.

Create a setup branch from main. Do the initial setup there, commit each step with proper Husky commit rules, then create a PR and merge it back into main.

After setup is merged, create a dev branch from main.

For every feature, create a branch off dev, work there, and then merge into dev via PR.

Main should only get merges from setup initially, then from dev after features are integrated.


🎨 Frontend (React)

Use Vite + React + TypeScript.

Styling: TailwindCSS.

State: Zustand.

Data fetching: TanStack Query (React Query).

Component Library: shadcn/ui

Form handling: React Hook Form.

Add absolute imports via tsconfig.json.

⚙️ Backend (NestJS)

Framework: NestJS + TypeScript.

ORM: Prisma.

API style: REST for now with the ability to change for GraphQL or add it with REST.

Add configuration module with .env.

🗄️ Database Setup

Default: SQLite (works out-of-the-box for local hype).

Include PostgreSQL option, commented, so it’s easy to switch later.

Also prepare a MongoDB option (with Prisma Mongo connector).

Provide separate .env.example entries for each database type.

Example .env.example:

# Default SQLite

DATABASE_URL="file:./dev.db"

# PostgreSQL (uncomment if needed)

# DATABASE_URL="postgresql://user:password@localhost:5432/mydb"

# MongoDB (optional)

# DATABASE_URL="mongodb://localhost:27017/mydb"

🛠️ Shared & Tooling

Shared folder /shared for constants, types, and utils.

ESLint + Prettier (unified config for frontend & backend).

EditorConfig for consistency.

GitHub Actions (optional) for lint/test CI.

✅ Goal: A ready-to-code full-stack boilerplate with clean commits and branches, so we can demo or extend quickly in an interview/live coding session.
