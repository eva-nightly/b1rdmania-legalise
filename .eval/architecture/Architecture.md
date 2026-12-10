# Architecture

Legalise is a matter-scoped legal workflow platform. Its FastAPI backend provides authenticated APIs, AI orchestration, document processing, retrieval, and governance controls; PostgreSQL and Alembic support versioned schemas and tamper-evident audit records. AI execution is mediated by provider adapters and runtime gates for permissions, privilege posture, and advice boundaries. The React SPA presents matter workflows, document editing, reviews, sign-offs, and audit evidence. Tests, smoke evaluations, and reference modules exercise or demonstrate the system.

## Modules

| module | summary | AI |
| --- | --- | --- |
| `backend/alembic` | Versioned PostgreSQL schema, vector search, and database-enforced audit constraints. | [AI] |
| `backend/app` | FastAPI application, domain services, AI gateway, governance runtime, persistence models, and operational tools. | [AI] |
| `backend/app/modules/anonymisation` | Detects and tokenises PII, using Presidio with an LLM fallback, and records anonymisation outcomes. | [AI] |
| `backend/app/modules/assistant` | Orchestrates matter-scoped assistant conversations, retrieval context, model calls, and tool execution. | [AI] |
| `backend/app/modules/chronology` | Extracts dated events from matter documents and applies a disclosure gate to restricted material. | [AI] |
| `backend/app/modules/document_edit` | Generates structured document edits and resolves proposed changes with anchoring and concurrency safeguards. | [AI] |
| `backend/contrib/state_machine` | Dormant state-machine primitives for definitions, instances, gated transitions, and audit events. | — |
| `backend/scripts` | CLI utilities for generating signing keys and signing module manifests. | — |
| `backend/tests` | Unit, integration, and smoke coverage for APIs, governance, AI workflows, persistence, and operations. | [AI] |
| `evals` | End-to-end smoke checks for authentication, matter isolation, and demo seeding. | — |
| `examples/modules/contract_review` | Reference governed capability for producing structured contract findings. | [AI] |
| `examples/modules/example-tab` | Reference matter tab integrating a React view with a matter-scoped backend model call. | [AI] |
| `examples/modules/pre_motion` | Reference capability demonstrating governed multi-document input and multi-artifact output. | [AI] |
| `frontend` | Vite build, SPA proxy, and unit and browser test configuration. | — |
| `frontend/e2e` | Playwright user journeys covering authentication, governed AI workflows, reviews, and audit verification. | [AI] |
| `frontend/og-src` | Static HTML and CSS source for generating the social card image. | — |
| `frontend/scripts` | Local static server for previewing the built SPA in E2E workflows. | — |
| `frontend/src` | React application, API clients, matter workflows, governance interfaces, and module catalogue. | [AI] |
| `frontend/src/modules/anonymisation` | UI for triggering anonymisation and inspecting redacted text and token mappings. | — |
| `frontend/src/modules/document_edit` | Rich document editor for versioning, tracked changes, review notes, and AI-proposed edits. | [AI] |
| `frontend/src/modules/document_preview` | In-browser DOCX and PDF preview, navigation, search, and text selection. | — |

## Module dependencies

```mermaid
graph LR
  m0["backend/alembic"] --> m1["backend/app"]
  m2["backend/app/modules/anonymisation"] --> m1["backend/app"]
  m3["backend/app/modules/assistant"] --> m1["backend/app"]
  m4["backend/app/modules/chronology"] --> m1["backend/app"]
  m5["backend/app/modules/document_edit"] --> m1["backend/app"]
  m6["backend/contrib/state_machine"] --> m1["backend/app"]
  m7["backend/scripts"] --> m1["backend/app"]
  m8["backend/tests"] --> m1["backend/app"]
  m8["backend/tests"] --> m6["backend/contrib/state_machine"]
  m9["evals"] --> m1["backend/app"]
  m10["examples/modules/contract_review"] --> m1["backend/app"]
  m11["examples/modules/example-tab"] --> m1["backend/app"]
  m12["examples/modules/pre_motion"] --> m1["backend/app"]
  m13["frontend"] --> m17["frontend/src"]
  m14["frontend/e2e"] --> m17["frontend/src"]
  m14["frontend/e2e"] --> m1["backend/app"]
  m16["frontend/scripts"] --> m13["frontend"]
  m17["frontend/src"] --> m1["backend/app"]
  m18["frontend/src/modules/anonymisation"] --> m17["frontend/src"]
  m19["frontend/src/modules/document_edit"] --> m17["frontend/src"]
  m20["frontend/src/modules/document_preview"] --> m17["frontend/src"]
```

_`[AI]` marks modules with AI/LLM touchpoints (prompt files, model API calls, agent logic)._
