## Prompt (With CLAUDE.md)

Analyze this repository.

Explain:

1. Architecture overview

2. Folder structure

3. Main modules

4. Strengths

5. Weaknesses

6. Recommended next steps

Provide your analysis as if you were onboarding a new software developer to this project.

## Answer

Let me explore the repository structure first.

  Searched for 3 patterns, read 14 files, listed 1 directory, ran 2 shell commands

Here is the full onboarding analysis.

---
Repository Analysis: ai-dev-lab

1. Architecture Overview

This is a NestJS monorepo-style workspace used as a learning lab for Claude Code, AI-assisted development, and GitHub workflows. The sole application is a REST API called enterprise-demo-api, following NestJS's opinionated module-based architecture.

Client Request
     │
     ▼
Controller  (HTTP layer — routing, decorators)
     │
     ▼
Service     (business logic)
     │
     ▼
[Database]  (planned via TypeORM — not yet wired)

The project has clear architectural rules defined in CLAUDE.md: DTOs required, ValidationPipe required, Repository Pattern preferred, no synchronize: true in production.

---
2. Folder Structure

ai-dev-lab/
├── CLAUDE.md                          # Rules for Claude Code (architecture, git, feature dev)
├── .gitignore
├── backend/
│   └── enterprise-demo-api/           # NestJS application
│       ├── src/
│       │   ├── main.ts                # App bootstrap (entry point)
│       │   ├── app.module.ts          # Root module
│       │   ├── app.controller.ts      # Root GET / → "Hello World"
│       │   ├── app.service.ts
│       │   └── modules/
│       │       └── products/          # First feature module
│       │           ├── products.module.ts
│       │           ├── products.controller.ts  # GET /products
│       │           ├── products.service.ts     # Hardcoded in-memory data
│       │           ├── products.controller.spec.ts
│       │           └── products.service.spec.ts
│       ├── test/
│       │   └── app.e2e-spec.ts        # E2E test scaffold
│       ├── .env                       # DB credentials (gitignored)
│       └── package.json
├── docs/
│   ├── experiments/                   # Lab experiment logs
│   │   ├── 001-postgres-swagger.md    # Postgres + Swagger setup notes
│   │   └── 002-repository-analysis.md # Claude accuracy evaluation
│   └── prompts/                       # Reusable prompts for Claude
│       └── 001-repository-analysis.md.md
└── screenshots/                       # UI screenshot storage

---
3. Main Modules

┌────────────────┬───────────────────┬──────────────────────────────────────────┐
│     Module     │       File        │              Responsibility              │
├────────────────┼───────────────────┼──────────────────────────────────────────┤
│ AppModule      │ app.module.ts     │ Root module, imports all feature modules │
├────────────────┼───────────────────┼──────────────────────────────────────────┤
│ ProductsModule │ modules/products/ │ Products feature: controller + service   │
└────────────────┴───────────────────┴──────────────────────────────────────────┘

Key dependencies installed (but not all wired up yet):

┌─────────────────────────────────────┬─────────────────────────────────┬───────────────────────────┐
│               Package               │             Purpose             │          Status           │
├─────────────────────────────────────┼─────────────────────────────────┼───────────────────────────┤
│ @nestjs/swagger                     │ API docs (Swagger UI)           │ Installed, not configured │
├─────────────────────────────────────┼─────────────────────────────────┼───────────────────────────┤
│ @nestjs/config                      │ Environment variable management │ Installed, not used       │
├─────────────────────────────────────┼─────────────────────────────────┼───────────────────────────┤
│ class-validator + class-transformer │ DTO validation                  │ Installed, not used       │
└─────────────────────────────────────┴─────────────────────────────────┴───────────────────────────┘

Not yet installed:
- @nestjs/typeorm / typeorm / pg — Database ORM (.env has DB credentials but TypeORM is missing from package.json)

---
4. Strengths

- Clean module structure. The modules/products/ folder already demonstrates the NestJS feature-module pattern correctly.
- Architecture rules are documented. CLAUDE.md defines explicit conventions (DTOs, ValidationPipe, Repository Pattern) that keep the codebase consistent.
- Experiment documentation. The docs/experiments/ pattern is excellent — it creates a record of what was tried, what worked, and lessons learned.
- Test files exist. Both products.controller.spec.ts and products.service.spec.ts are in place, establishing the testing habit early.
- Secrets are gitignored. .env and dist/ are properly excluded from version control.
- Modern stack. NestJS v11, TypeScript 5.7, Jest 30 — all current.

---
5. Weaknesses

Gap between what is installed and what is actually wired:

1. No ValidationPipe in main.ts. class-validator is installed, but without app.useGlobalPipes(new ValidationPipe()) in main.ts, validation decorators on DTOs do nothing.
2. No Swagger configuration in main.ts. @nestjs/swagger is a dependency but there is no SwaggerModule.setup(...) call, so no docs UI is running.
3. No DTOs. CLAUDE.md mandates DTOs, but the Products module has none — the controller accepts/returns raw objects with no type enforcement.
4. No database layer. .env has PostgreSQL credentials. @nestjs/config is installed. But TypeORM is not in package.json and AppModule has no TypeOrmModule import. The service returns hardcoded mock data.
5. No Repository Pattern. Required by CLAUDE.md, but the service talks directly to in-memory data. No repository class exists.
6. Tests are minimal stubs. Both spec files only assert toBeDefined() — they confirm the module compiles, but test no actual behavior.
7. Only GET /products exists. No POST, PUT, DELETE, GET /products/:id — the Products module is read-only with a single hardcoded endpoint.

---
6. Recommended Next Steps

These follow the priority order from CLAUDE.md's feature development rules (DTO → Entity → Service → Controller → Test):

Step 1 — Wire up the basics in main.ts (10 minutes)
// Global validation
app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

// Swagger
const config = new DocumentBuilder().setTitle('Enterprise Demo API').build();
const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api', app, document);

Step 2 — Install and configure TypeORM + PostgreSQL
npm install @nestjs/typeorm typeorm pg
Then connect TypeOrmModule.forRoot(...) in AppModule using @nestjs/config to read the .env values.

Step 3 — Build the full Products CRUD following CLAUDE.md order:
1. CreateProductDto / UpdateProductDto with class-validator decorators
2. Product entity with TypeORM decorators
3. ProductsRepository (repository pattern)
4. Expand ProductsService with full CRUD using the repository
5. Expand ProductsController with POST, PATCH, DELETE, GET /:id
6. Write meaningful unit tests (not just toBeDefined)

Step 4 — Add GitHub Actions CI
Per the roadmap, set up a basic workflow: install → lint → test → build on every PR.

Step 5 — Follow the roadmap from CLAUDE.md:
- User Module
- Authentication (JWT / Passport)
- Product-User relationships

---
The project is at the "scaffolded but not yet functional" stage. The architecture decisions are sound — the gap is purely implementation. A developer can be productive within the codebase after Step 1-2, and the experiment docs are a good habit to keep as new features are built.

✻ Cooked for 1m 38s

※ recap: This repo is a NestJS learning lab for Claude Code and AI-assisted development. We completed a full architecture analysis. Next: wire up ValidationPipe and Swagger in main.ts to activate the already-installed dependencies. (disable recaps in /config)