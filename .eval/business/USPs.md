# Unique selling propositions

_Each USP is sourced to a business document (verbatim) and mapped to the components that deliver it._

## Governed AI for legal work

Legal AI output is traceable and reviewable, and is never presented as final legal advice.

- **Sources:**
  - `business.md`: "Legalise is open-source governance infrastructure for AI-assisted legal work."
  - `business.md`: "AI output on legal matters is traceable, reviewable and never presented as final legal advice."
- **Delivered by:**
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Auditable AI activity

Every AI step is logged so a lawyer can audit what was asked and what the model answered.

- **Sources:**
  - `business.md`: "Every AI step is logged so a lawyer can audit who asked what and what the model answered."
- **Delivered by:**
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Firm control of sensitive data

Sensitive client data stays under the firm's control.

- **Sources:**
  - `business.md`: "Sensitive client data stays under the firm's control."
- **Delivered by:**
  - `backend/tests/test_observability::TestScrubDict.test_non_string_sensitive_value_redacted`, matched on name "sensitive" in TestScrubDict.test_non_string_sensitive_value_redacted

## Bring-your-own model keys

Users supply their own Anthropic or OpenAI key; Legalise does not bundle or resell model access.

- **Sources:**
  - `repository/docs/adr/ADR-001-byo-model-keys.md`: "**Liability and positioning.** Legalise's public claim (docs/TRUST.md §2) is that it "does not bundle, resell, or intermediate model access"."
  - `repository/docs/adr/ADR-001-byo-model-keys.md`: "Every user brings their own Anthropic/OpenAI key, stored AES-256-GCM encrypted per user (`backend/app/core/user_keys.py`), decrypted only at call time, never logged."
- **Delivered by:**
  - `backend/tests/test_key_rotation::test_encrypt_decrypt_roundtrip`, matched on name "encrypt" in test_encrypt_decrypt_roundtrip; name "decrypt" in test_encrypt_decrypt_roundtrip; path "key" in backend/tests/test_key_rotation
  - `frontend/src/auth/Settings::SettingsKeys`, matched on named by the model while reading the business documents

## Tamper-evident audit record

The audit trail is append-only and hash-chained, with verification available in the product and in exported matter bundles. The stated limit is that it is tamper-evident, not tamper-proof.

- **Sources:**
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "The product's entire claim is that the audit trail is a *record*, not a log: "every step writes to an audit log the application cannot edit or delete" (README)."
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "**Hash chain** (migration `0030_audit_hash_chain.py`): an append-only `audit_chain` table, one row per audit row, written synchronously by an `AFTER INSERT` trigger."
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "**Verification lives in three places:** `verify_audit_chain` (Python re-computation, structured issue codes), `GET /api/matters/{slug}/audit/chain` (third-party verification: export the head hash, later re-verify), and the matter export bundle."
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "**Exports verify offline** (PR #258): every matter export ships `audit_chain.json` (each chain row in the exact canonical string form the hashes are computed over, plus a head summary) and `verify_chain.py`, a stdlib-only verifier copied verbatim into the zip (`backend/app/core/export_chain_verifier.py`)."
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "Honest limit, stated everywhere it matters: this is tamper-**evident**, not tamper-proof."
- **Delivered by:**
  - `backend/alembic/versions/0030_audit_hash_chain::upgrade`, matched on path "0030_audit_hash_chain.py" in backend/alembic/versions/0030_audit_hash_chain.py
  - `backend/app/core/audit_chain::verify_audit_chain`, matched on name "verify_audit_chain" in backend/app/core/audit_chain.py
  - `backend/tests/test_export_audit_chain::test_export_carries_chain_and_verifies_offline`, matched on name "offline" in test_export_carries_chain_and_verifies_offline; name "verifi" in test_export_carries_chain_and_verifies_offline; name "chain" in test_export_carries_chain_and_verifies_offline
  - `backend/tests/test_audit_chain::test_python_verifier_matches_database_hash_recipe`, matched on name "python" in test_python_verifier_matches_database_hash_recipe; name "verifi" in test_python_verifier_matches_database_hash_recipe; path "chain" in backend/tests/test_audit_chain

## Offline export verification

A recipient can verify an exported audit trail using the included verifier, without the app, a network connection or a database.

- **Sources:**
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "**Exports verify offline** (PR #258): every matter export ships `audit_chain.json` (each chain row in the exact canonical string form the hashes are computed over, plus a head summary) and `verify_chain.py`, a stdlib-only verifier copied verbatim into the zip (`backend/app/core/export_chain_verifier.py`)."
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "A recipient can prove the trail intact on a bare Python 3 install — no app, no network, no database."
- **Delivered by:**
  - `backend/tests/test_export_audit_chain::test_export_carries_chain_and_verifies_offline`, matched on name "offline" in test_export_carries_chain_and_verifies_offline; name "verifi" in test_export_carries_chain_and_verifies_offline; name "chain" in test_export_carries_chain_and_verifies_offline

## Legible human accountability

Planned: Sign-off makes clear who signed, whether the signer was also the author, and whether the reviewer actually looked—supporting an accountability story for regulators and insurers.

- **Sources:**
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "The regulatory story (SRA supervision, post-Mazur guidance): AI can draft, but a named human must stay accountable, and a workspace that lets AI-authored work be silently rubber-stamped — or lets an author quietly certify their own output — has no supervision story."
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "This is the thesis: *the machine signs its own record; the human signs the work.* It is a product invariant, not a workflow preference, because it is the thing competitors structurally don't have (sign-off + posture on an output is "the lane none of them occupy")."
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "But the record never hides it: `signer_is_author` (computed against `artifact.created_by_id`, `signoff.py:264`) is written into the audit payload and rendered in UI/exports as "author — self-signed, not independent review"."
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: ""Who stayed accountable, and did they actually look?" is answerable from the record alone."
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "That is the pitch to regulators/insurers."
- **Delivered by:** _no linked components_

## Matter-scoped, governed AI

Planned: Legalise differentiates itself by scoping, gating, and recording each AI action against a matter, with grounded, citable answers and no cross-matter chat.

- **Sources:**
  - `repository/docs/adr/ADR-004-matter-first.md`: "Legalise's differentiation is that every AI action is *scoped, gated, and recorded against a matter* — the unit a solicitor, regulator, or insurer actually reasons about."
  - `repository/docs/adr/ADR-004-matter-first.md`: "**Chat is scoped to one matter and cannot see others.** Context is assembled per turn: matter spine (document *index* — titles not bodies, capped), chronology digest, recent messages (rolling summary + cap), and audited retrieval hits (ADR-006), under a token budget."
  - `repository/docs/adr/ADR-004-matter-first.md`: "Answers are grounded and citable per matter; "what did the AI see" has a per-matter answer."
  - `repository/docs/adr/ADR-004-matter-first.md`: "This is the differentiation vs Harvey/Legora — they have citations; they don't have posture + sign-off + audit scope *per matter*."
  - `repository/docs/adr/ADR-004-matter-first.md`: "**Do not add a workspace-global or cross-matter chat.** It instantly breaks the isolation claim ("the assistant is scoped to one matter and can't see others" — README question 1), un-scopes the audit story, and moves the product into the commodity lane where it loses."
- **Delivered by:**
  - `backend/app/modules/assistant/pipeline::_keyless_retrieval_answer`, matched on name "answ" in _keyless_retrieval_answer; name "retrieval" in _keyless_retrieval_answer; description "question" in its description; +11 more
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Imported skills with provenance

Planned: Skills come through an import process and are pinned to a commit SHA, so updates cannot reach runtime silently.

- **Sources:**
  - `repository/docs/adr/ADR-005-skills-import-only.md`: "Skills arrive **only** via import, from two sources: the Lawve catalogue (`backend/app/core/lawve_import.py`, list + draft) and any public GitHub repo with a `SKILL.md` (`backend/app/core/github_import.py`)."
  - `repository/docs/adr/ADR-005-skills-import-only.md`: "Every import is **pinned to a commit SHA** (`_resolve_ref` resolves branch/tag → SHA; the SHA lands in the manifest `source_url`)."
  - `repository/docs/adr/ADR-005-skills-import-only.md`: "Updating a skill is a fresh import through the ceremony — a prompt change can never reach the runtime silently."
- **Delivered by:**
  - `backend/app/core/github_import::_resolve_ref`, matched on name "_resolve_ref" in backend/app/core/github_import.py; name "ref" in _resolve_ref; name "resolve" in _resolve_ref; +6 more
  - `backend/app/core/lawve_import::_resolve_ref`, matched on name "_resolve_ref" in backend/app/core/lawve_import.py; name "ref" in _resolve_ref; name "resolve" in _resolve_ref; +5 more
  - `frontend/src/matter/GenericSkillRunner::GenericSkillRunner`, matched on named by the model while reading the business documents

## Hybrid retrieval over indexed documents

Combines vector search and PostgreSQL full-text search to retrieve context from indexed documents.

- **Sources:**
  - `repository/docs/adr/ADR-006-hybrid-local-retrieval.md`: "**Retrieval is hybrid:** pgvector cosine (HNSW) + Postgres full-text (GIN tsvector) with reciprocal-rank fusion, over `document_chunks` (migration 0036: text + char offsets + `vector(384)` + generated tsvector), indexed-docs-only (`documents.index_status`, migration 0037)."
- **Delivered by:**
  - `backend/app/core/retrieval::_vector_candidates`, matched on name "vector" in _vector_candidates; description "cosine" in its description; path "retrieval" in backend/app/core/retrieval; +1 more
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## In-tenant embeddings for privileged documents

Embeddings are computed locally, so indexing privileged documents does not send their text to an embeddings provider.

- **Sources:**
  - `repository/docs/adr/ADR-006-hybrid-local-retrieval.md`: "But the obvious fix (call a hosted embeddings API) breaks the privilege story: legal professional privilege can be waived by disclosure to a third party, and Legalise's TRUST.md §1 promise is "indexing privileged documents does not send text to a model provider"."
  - `repository/docs/adr/ADR-006-hybrid-local-retrieval.md`: "**Embeddings are computed locally, in-tenant, keyless by default:** `fastembed` BAAI/bge-small-en-v1.5, 384-dim ONNX, CPU, no torch (`backend/app/core/embeddings.py`)."
- **Delivered by:**
  - `backend/app/core/embeddings::_embed_fastembed_sync`, matched on name "fastemb" in _embed_fastembed_sync; path "embedding" in backend/app/core/embeddings; description "text" in its description
  - `backend/app/core/embeddings::_get_fastembed_model`, matched on name "fastemb" in _get_fastembed_model; path "embedding" in backend/app/core/embeddings
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Auditable, reviewable AI context

Each search has a per-turn audit trail, and the assistant’s relied-on passages are saved as clickable citations into the document reader.

- **Sources:**
  - `repository/docs/adr/ADR-006-hybrid-local-retrieval.md`: "**Every search is audited:** each turn writes a `retrieval.search` row (query hashed, k, hit_count, document_ids) — "what did the AI see" is a precise per-turn trail, replayable not inferred."
  - `repository/docs/adr/ADR-006-hybrid-local-retrieval.md`: "**Sources are first-class:** the assistant persists the passages it relied on (`assistant_messages.sources`, migration 0038), rendered as clickable citations into the document reader at the char range."
  - `repository/docs/adr/ADR-006-hybrid-local-retrieval.md`: "Reviewable before sign-off."
- **Delivered by:**
  - `backend/app/modules/assistant/pipeline::_audit_retrieval_search`, matched on name "hit_count" in the code of backend/app/modules/assistant/pipeline.py; name "search" in _audit_retrieval_search; name "retrieval" in _audit_retrieval_search; +6 more
  - `frontend/src/modules/document_edit/editorText::findNormalizedRange`, matched on name "range" in findNormalizedRange; module "citation" in module frontend/src; module "clas" in module frontend/src; +17 more
  - `frontend/src/matter/tabs/AssistantTab::AssistantSawPanel`, matched on named by the model while reading the business documents
  - `frontend/src/matter/MessageBubble::AssistantMessageView`, matched on named by the model while reading the business documents

## Supervision of external workspace exports

External workspace exports can be ingested into read-only matters with document-level provenance grades, allowing Legalise to supervise work it did not produce.

- **Sources:**
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "To be a register, it must be able to supervise exports from *other* tools."
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "`backend/app/core/external_pack.py` (mounted at `/api/external`) ingests an external workspace export via an **adapter registry** (Mike first) into an **external matter that is read-only**: created `C_paused`, no model calls, no skills."
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "**Three-grade provenance, recorded per document** — an honesty boundary, not a quality score (`external_pack.py`, `HASH_*` constants)."
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "The grade states *which claim is being made*, never upgrades itself, and is surfaced on the register face."
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "Legalise can answer the four questions about work it didn't produce — the claim that makes "register underneath them" more than copy."
- **Delivered by:**
  - `backend/app/core/external_pack::ingest_external_pack`, matched on name "external_pack" in the code of backend/app/core/external_pack.py; name "ingest" in ingest_external_pack; name "pack" in ingest_external_pack; +2 more
  - `backend/app/core/external_pack::MikeAdapter._normalise_manifest`, matched on name "mike" in MikeAdapter._normalise_manifest; name "adapt" in MikeAdapter._normalise_manifest; path "pack" in backend/app/core/external_pack; +3 more

## Auditable AI calls

Audit records distinguish the model requested from the model that actually served the call, while storing prompt and response hashes rather than their contents.

- **Sources:**
  - `repository/docs/adr/ADR-009-model-gateway.md`: "**Audit-stamping contract:** the audit row records what actually happened — `model_used` = the model that *served* the call, `requested_model` kept separately, plus `provider`, prompt/response SHA-256 hashes (never the prompt/response bodies themselves), tokens, latency, posture."
  - `repository/docs/adr/ADR-009-model-gateway.md`: "**Do not store prompt/response bodies in audit rows.** Hash-only is the privacy contract (TRUST.md §8)."
- **Delivered by:** _no linked components_

## Fail-closed deletion

A deletion is treated as successful only when the content is gone and the deletion is recorded in the audit chain.

- **Sources:**
  - `repository/docs/adr/ADR-010-fail-closed-deletes.md`: "No success-reported, bytes-remaining state."
  - `repository/docs/adr/ADR-010-fail-closed-deletes.md`: ""We deleted it" is a verifiable claim: the bytes are gone *and* the record of deletion is in the chain."
- **Delivered by:** _no linked components_

## One key for multiple model vendors

Users can use OpenRouter with their own key to access multiple models without Legalise holding a server-side OpenRouter key.

- **Sources:**
  - `repository/docs/adr/ADR-011-openrouter.md`: "Users asked for model choice without holding one key per vendor."
  - `repository/docs/adr/ADR-011-openrouter.md`: "OpenRouter gives one key that unlocks many models over the OpenAI wire format, so it slots in as a thin parameterisation of the existing OpenAI provider rather than a new integration surface."
  - `repository/docs/adr/ADR-011-openrouter.md`: "**OpenRouter is a supported keyed provider** (`openrouter`), BYO-key only."
  - `repository/docs/adr/ADR-011-openrouter.md`: "There is no server-side OpenRouter key, not even the dev-only env fallback the other keyed providers have."
- **Delivered by:**
  - `backend/tests/test_openrouter_provider::TestGatewayOpenRouter.test_slash_model_served_via_openrouter_and_audited`, matched on name "serv" in TestGatewayOpenRouter.test_slash_model_served_via_openrouter_and_audited; name "openrout" in TestGatewayOpenRouter.test_slash_model_served_via_openrouter_and_audited; name "rout" in TestGatewayOpenRouter.test_slash_model_served_via_openrouter_and_audited
  - `frontend/src/auth/Settings::DefaultModelPicker`, matched on named by the model while reading the business documents

## Privacy-constrained model routing

OpenRouter requests are pinned to deny data collection, restricting routing to endpoints that neither train on nor retain prompts.

- **Sources:**
  - `repository/docs/adr/ADR-011-openrouter.md`: "**Privacy pin (not user-configurable in v1):** every request body carries `"provider": {"data_collection": "deny"}`, restricting OpenRouter's routing to upstream endpoints that neither train on nor retain prompts."
  - `repository/docs/adr/ADR-011-openrouter.md`: "Matter content must never reach a training/retention endpoint; this is the governance default, so there is no code path that omits it."
- **Delivered by:**
  - `backend/app/providers/openai_provider::OpenAIProvider._request_extras`, matched on name "data_collection" in the code of backend/app/providers/openai_provider.py
  - `backend/tests/test_openrouter_provider::TestOpenRouterProvider.test_every_request_carries_data_collection_deny`, matched on name "data_collection" in the code of backend/tests/test_openrouter_provider.py; name "collection" in TestOpenRouterProvider.test_every_request_carries_data_collection_deny; name "deny" in TestOpenRouterProvider.test_every_request_carries_data_collection_deny; +4 more

## Multiple sign-in options

Users can sign in with email and password, Google, Microsoft, GitHub, or a passwordless magic link.

- **Sources:**
  - `repository/docs/adr/ADR-012-social-and-magic-link-auth.md`: "**Google, Microsoft (Entra/Azure AD), and GitHub OAuth**, plus a **magic link** (passwordless email), sit alongside email/password — not instead of it."
- **Delivered by:**
  - `frontend/src/auth/MagicLinkForm::frontend/src/auth/MagicLinkForm.tsx`, matched on name "magic" in frontend/src/auth/MagicLinkForm.tsx; name "link" in frontend/src/auth/MagicLinkForm.tsx; name "auth" in frontend/src/auth/MagicLinkForm.tsx; +9 more

## Supervised AI aligned with the UKJT standard of care

Legalise positions its supervised AI as designed around the UKJT’s standard of reasonable skill and care.

- **Sources:**
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "The standard is unchanged: *reasonable skill and care*."
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "Treat the UKJT standard of care as the external spec Legalise is built to, and say so in positioning:"
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "Net: the design maps onto the standard of care an external authority — the Master of the Rolls — has now set out."
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "That is a positioning asset, not just an engineering one."
- **Delivered by:**
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Grounded, source-traceable AI output

Grounding, verbatim citations and honest labelling are intended to let claims be traced to their sources rather than trusted on faith.

- **Sources:**
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "**Grounding + verbatim citation** answer §B.4's "validate its outputs effectively" — retrieval-anchored, honestly-labelled output (see ADR-006, and the keyless extractive fallback in ADR-001) means a claim traces to a source rather than being trusted on faith."
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "**Do not weaken grounding/labelling to look slicker.** The honest-labelling and source-tracing are precisely what discharge the standard of care — they are the product, not friction to sand off."
- **Delivered by:**
  - `backend/app/modules/assistant/pipeline::_keyless_retrieval_answer`, matched on name "answ" in _keyless_retrieval_answer; name "keyles" in _keyless_retrieval_answer; name "retrieval" in _keyless_retrieval_answer; +2 more
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Legible authorship and sign-off with an audit hash chain

The design makes authorship and sign-off legible and uses an audit hash chain to support diligence and accountability.

- **Sources:**
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "**Author/signer legibility + audit hash chain** (ADR-003, ADR-002) answer the "who did the diligence, who signed" question the standard turns on."
- **Delivered by:** _no linked components_

## Bring your own key without intermediation

Legalise uses a BYO-key, no-intermediation approach so it manages the deploying firm’s risk without entering the model-access path.

- **Sources:**
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "**BYO-key, no intermediation** (ADR-001) matches the holding that liability sits with the *deploying firm* as data controller — Legalise manages the firm's risk without stepping into the model-access path."
- **Delivered by:** _no linked components_

## Matter-centred legal AI assistance

A solicitor can open a matter, upload documents, and use an AI assistant that drafts and cites sources as artifacts for human review.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "A UK legal-AI workspace built on one primitive: the **matter**."
  - `repository/docs/ARCHITECTURE.md`: "A solicitor opens a matter, uploads documents, and works through an AI assistant that drafts and cites its sources as *artifacts*."
  - `repository/docs/ARCHITECTURE.md`: "A human reviews the output and records a decision pinned to the exact content they saw."
- **Delivered by:**
  - `frontend/src/matter/tabs/AssistantTab::AssistantSawPanel`, matched on name "saw" in AssistantSawPanel; name "assistant" in AssistantSawPanel; module "content" in module frontend/src; +13 more
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Verifiable, matter-scoped audit trail

Consequential actions are recorded in a hash-chained register that can be checked separately. The chain provides tamper evidence, not external anchoring, and does not prevent rewriting if a privileged operator disables its triggers.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "The sequence is written to a hash-chained register that can be checked separately."
  - `repository/docs/ARCHITECTURE.md`: "**`GET /api/matters/{slug}/audit/chain`** (`backend/app/api/matters.py:674`) returns `verified` plus the head `chain_hash` — the matter's fingerprint; export it and any later verification proves the trail was not rewritten."
  - `repository/docs/ARCHITECTURE.md`: "**Limit:** this is tamper-*evidence*, not external anchoring."
  - `repository/docs/ARCHITECTURE.md`: "It detects edit / delete / reorder of DB history while the chain table and triggers are present, but a privileged operator who disables the triggers can rewrite unanchored history."
- **Not in the sources:** The quotes do not specify which consequential actions are recorded in the chain.
- **Delivered by:** _no linked components_

## Sign-off tied to the exact output

Human review records a decision against the exact output content, keeps prior decisions append-only, and makes clear when the author signed their own work.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "Professional sign-off (`backend/app/core/signoff.py`) records human review."
  - `repository/docs/ARCHITECTURE.md`: "**Pins the exact output** — `artifact_hash` is the SHA-256 of canonical JSON `{artifact_id, kind, payload}` (the payload, not rendered HTML)."
  - `repository/docs/ARCHITECTURE.md`: "**Is append-only** — `current_signoff_ids` derives the live decision from the newest-by-timestamp row; a new decision never mutates a prior."
  - `repository/docs/ARCHITECTURE.md`: "**Author ≠ signer.** By default any user may sign, including the author — the design target is the sole-practitioner loop."
  - `repository/docs/ARCHITECTURE.md`: "The record never hides it: `signer_is_author` (against `artifact.created_by_id`) is written into the audit payload, so a self-signed output reads as exactly that in any export."
- **Delivered by:**
  - `backend/app/core/signoff::current_signoff_ids`, matched on name "current_signoff_ids" in backend/app/core/signoff.py; name "ids" in current_signoff_ids; name "current" in current_signoff_ids; +1 more

## Full workspace for self-hosted deployments

Self-hosted deployments provide the full workspace; the hosted application backend is currently off.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "The hosted application backend is currently off."
  - `repository/docs/ARCHITECTURE.md`: "Self-hosted deployments provide the full workspace."
- **Delivered by:** _no linked components_

## Supervise external workspace exports

An external workspace export can be ingested into a read-only, paused matter with document artifacts and an audit record.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "`backend/app/core/external_pack.py` (mounted at `/api/external`) read-ingests an external workspace export (Mike adapter first) into a `C_paused` (read-only) matter with WORM document artifacts and an `external.pack.ingested` row — the cross-platform "supervise someone else's export" path."
- **Delivered by:**
  - `backend/app/core/external_pack::ingest_external_pack`, matched on name "external_pack" in the code of backend/app/core/external_pack.py; name "ingest" in ingest_external_pack; name "pack" in ingest_external_pack; +2 more

## Auditable supervision

Sign-surface opens and decisions are recorded so review latency can be reconstructed; implausibly fast sign-offs are flagged, not blocked.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**Supervision legibility (M13).** The first open of a sign surface writes an idempotent `output.review.opened` row; latency is derived at read time (open → decision) and an implausibly fast sign-off is flagged `implausible_speed` on the payload."
  - `repository/docs/ARCHITECTURE.md`: "This is **recorded, not blocked**."
- **Delivered by:**
  - `backend/app/core/signoff::implausible_speed_threshold_seconds`, matched on name "speed" in implausible_speed_threshold_seconds; name "implausible" in implausible_speed_threshold_seconds; description "review" in its description

## User-controlled model access

Production uses user-provided provider keys rather than server-paid keys, and supports a local Ollama provider alongside keyed providers.

- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**Providers:** Anthropic, OpenAI, and OpenRouter (keyed), Ollama (local, keyless), plus a deterministic `stub-echo` provider for smoke tests and the demo."
  - `repository/docs/ARCHITECTURE.md`: "**BYO key, no server-paid keys in prod.** User keys are stored encrypted per user (`backend/app/core/user_keys.py`, AES-256-GCM), decrypted for a single call."
- **Delivered by:**
  - `backend/tests/test_key_rotation::test_encrypt_decrypt_roundtrip`, matched on name "encrypt" in test_encrypt_decrypt_roundtrip; name "decrypt" in test_encrypt_decrypt_roundtrip; path "key" in backend/tests/test_key_rotation
  - `backend/tests/test_smoke_evals::TestPostureRouting.test_b_mixed_without_local_falls_back_to_keyed`, matched on name "keyed" in TestPostureRouting.test_b_mixed_without_local_falls_back_to_keyed; name "local" in TestPostureRouting.test_b_mixed_without_local_falls_back_to_keyed; name "rout" in TestPostureRouting.test_b_mixed_without_local_falls_back_to_keyed; +1 more
  - `frontend/src/auth/Settings::SettingsKeys`, matched on named by the model while reading the business documents

## Governed imports for community skills

Skills are imported from their authors’ repositories at a pinned commit and pass through a trust ceremony before they can run.

- **Sources:**
  - `repository/docs/BUILDING_SKILLS.md`: "You own the repo; Legalise imports it at a pinned commit, converts the frontmatter into a governed module draft, and walks it through the trust ceremony before anything runs."
  - `repository/docs/CATALOGUE.md`: "Skills for Legalise live in their authors' own repositories and import through the trust ceremony at a pinned commit."
  - `repository/docs/CATALOGUE.md`: "The import runs the full trust ceremony before anything can run."
- **Delivered by:**
  - `backend/tests/test_github_import::test_root_skill_md_pinned_and_licensed`, matched on name "pinn" in test_root_skill_md_pinned_and_licensed; path "import" in backend/tests/test_github_import
  - `backend/tests/test_trust_ceremony::test_unverified_path_walks_seven_states`, matched on name "walk" in test_unverified_path_walks_seven_states; path "trust" in backend/tests/test_trust_ceremony; path "ceremony" in backend/tests/test_trust_ceremony

## Imported skills run as prompts, not repository code

The skill’s instructions become a system prompt inside a governance seam; no code from the author’s repository executes.

- **Sources:**
  - `repository/docs/BUILDING_SKILLS.md`: "No code from your repo executes: imported skills are prompt-runtime, meaning your instructions become the system prompt inside the full governance seam (posture gate, read grants, advice boundary, invocation audit, provider call, model audit, write grants, artifact write, completion audit)."
- **Delivered by:**
  - `backend/tests/test_prompt_runtime::test_prompt_invocation_requires_write_grant`, matched on name "write" in test_prompt_invocation_requires_write_grant; name "invocation" in test_prompt_invocation_requires_write_grant; name "prompt" in test_prompt_invocation_requires_write_grant; +2 more
  - `backend/tests/test_prompt_runtime::test_prompt_invocation_requires_read_grant`, matched on name "invocation" in test_prompt_invocation_requires_read_grant; name "prompt" in test_prompt_invocation_requires_read_grant; name "grant" in test_prompt_invocation_requires_read_grant; +1 more
  - `frontend/src/matter/GenericSkillRunner::GenericSkillRunner`, matched on named by the model while reading the business documents

## Legal work is framed for solicitor review

Skill outputs are presented as drafts for solicitor review rather than as final legal work.

- **Sources:**
  - `repository/docs/BUILDING_SKILLS.md`: "The output must present itself as a draft for a named solicitor to review and sign."
  - `repository/docs/CATALOGUE.md`: "**A listing is not an endorsement.** Every import runs the full inspection ceremony regardless of what this file says, and every output is a draft for solicitor review."
  - `repository/docs/CATALOGUE.md`: "The SKILL.md states plainly that output is a draft for solicitor review."
- **Delivered by:**
  - `frontend/src/matter/GenericSkillRunner::GenericSkillRunner`, matched on named by the model while reading the business documents

## Governed, reviewable skill workflow

A skill declares what it needs, the matter grants access, runtime checks enforce those permissions, and the output can be reviewed, signed, and preserved in the matter record.

- **Sources:**
  - `repository/docs/EVALUATING.md`: "By the end you will have opened a sample matter, inspected the files the skill can use, added and enabled a governed skill, run it through the durable job path, reviewed and signed the output, read matter Activity, and exported the working pack."
  - `repository/docs/EVALUATING.md`: "That sequence is the smallest end-to-end demonstration of the review workflow: a skill declares what it needs, the matter grants it, runtime checks enforce it, output is signed, and the record preserves what happened."
- **Delivered by:**
  - `frontend/src/matter/GenericSkillRunner::GenericSkillRunner`, matched on named by the model while reading the business documents
  - `examples/modules/contract_review/capability::review_contract.system`, matched on named by the model while reading the business documents

## Matter activity and export record

The workflow records the run, model call, output, sign-off, and gates or denials; an export pack includes matter metadata, documents, outputs, sign-off records, reviews, and reconstruction data.

- **Sources:**
  - `repository/docs/EVALUATING.md`: "Confirm it shows the story of the run: skill run, model call, output, sign-off, and any gates or denials."
  - `repository/docs/EVALUATING.md`: "The pack contains the matter metadata, documents, outputs, sign-off records, reviews, reconstruction data, and README/manifest copy that states the limits."
- **Delivered by:**
  - `backend/tests/test_export_completeness::test_export_bundle_includes_artifacts_reviews_reconstruction_readme`, matched on name "readme" in test_export_bundle_includes_artifacts_reviews_reconstruction_readme; name "includ" in test_export_bundle_includes_artifacts_reviews_reconstruction_readme; name "reconstruction" in test_export_bundle_includes_artifacts_reviews_reconstruction_readme; +1 more

## Governed, signable assistant turns

Each assistant turn is a governed, inspectable, signable unit; outputs can be pinned by hash through human sign-off, with append-only history.

- **Sources:**
  - `repository/docs/LIMITATIONS.md`: "Every turn is one governed, inspectable, **signable** unit."
  - `repository/docs/LIMITATIONS.md`: "**Human sign-off** pins each output by hash; the history is append-only."
- **Delivered by:**
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Local, keyless retrieval protects privileged content

Retrieval uses a local, keyless embedding backend, so privileged content is not sent to a third party to be indexed.

- **Sources:**
  - `repository/docs/LIMITATIONS.md`: "Retrieval embeds with `BAAI/bge-small-en-v1.5` (fastembed), which runs locally and keylessly."
  - `repository/docs/LIMITATIONS.md`: "This is a deliberate tradeoff, not a gap: privileged content is never sent off the box to be indexed."
- **Delivered by:**
  - `backend/app/core/embeddings::_embed_fastembed_sync`, matched on name "fastemb" in _embed_fastembed_sync; name "embed" in _embed_fastembed_sync
  - `backend/app/core/embeddings::_get_fastembed_model`, matched on name "fastemb" in _get_fastembed_model
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Open-source UK legal-AI workspace

Legalise is described as an open-source UK legal-AI workspace in evaluation release.

- **Sources:**
  - `repository/docs/README.md`: "Legalise is an open-source UK legal-AI workspace in evaluation release."
- **Delivered by:** _no linked components_

## Planned: audited hybrid retrieval across a matter

Planned: retrieve relevant passages across the matter using hybrid search, with searches and reads logged for an audit trail.

- **Sources:**
  - `repository/docs/RETRIEVAL_DESIGN.md`: "Turn the assistant from "reads a few documents" into "retrieves the relevant passages across the whole matter", with every search and read logged so "what did the AI see?" is a precise audit trail."
  - `repository/docs/RETRIEVAL_DESIGN.md`: "Hybrid retrieval = vector similarity ∪ full-text, merged and ranked."
  - `repository/docs/RETRIEVAL_DESIGN.md`: "**Access: governed, audited tools.** The assistant calls `search_documents` and `read_document` rather than receiving stuffed bodies; each call writes an audit row."
- **Delivered by:**
  - `backend/app/core/retrieval::search_documents`, matched on name "search_documents" in backend/app/core/retrieval.py
  - `backend/app/core/retrieval::read_document`, matched on name "read_document" in backend/app/core/retrieval.py
  - `backend/app/modules/assistant/pipeline::_audit_retrieval_search`, matched on name "search" in _audit_retrieval_search; name "retrieval" in _audit_retrieval_search; module "retriev" in module backend/app/modules/assistant; +5 more
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Matter-first legal workspace

The open-source UK legal AI workspace is in evaluation release, with a chat-led matter shell and Files, Skills, Activity, and signed outputs alongside it.

- **Sources:**
  - `repository/docs/ROADMAP.md`: "Open-source UK legal AI workspace in evaluation release."
  - `repository/docs/ROADMAP.md`: "The chat-led matter shell shipped."
  - `repository/docs/ROADMAP.md`: "Chat is the default landing surface, with Files, Skills, Activity, and signed outputs alongside, and bespoke module tabs collapsed into the generic runner."
- **Delivered by:**
  - `frontend/src/matter/tabs/AssistantTab::AssistantTab`, matched on named by the model while reading the business documents

## Files as first-class records

Files support ingress, extraction, versions, and optional anonymisation; original-file retrieval is owner-only and audited.

- **Sources:**
  - `repository/docs/ROADMAP.md`: "**Files** as first-class records: ingress, extraction, versions, optional anonymisation (Presidio + deterministic token map + detokenise), owner-only original-file retrieval with a `document.original.accessed` audit row."
- **Delivered by:**
  - `backend/app/modules/anonymisation/presidio_engine::backend/app/modules/anonymisation/presidio_engine.py`, matched on name "presidio" in backend/app/modules/anonymisation/presidio_engine.py; name "anonymisation" in backend/app/modules/anonymisation/presidio_engine.py; module "map" in module backend/app/modules/anonymisation; +3 more
  - `backend/app/modules/anonymisation/pipeline::_run_claude.user_prompt`, matched on named by the model while reading the business documents

## Permission-aware skills and model calls

Skill manifests declare required capabilities, which the runtime checks at privileged boundaries. The model gateway applies advice-boundary and posture gates before calls to Anthropic, OpenAI, or Ollama.

- **Sources:**
  - `repository/docs/ROADMAP.md`: "**Permission runtime.** Manifests declare what a skill needs; the runtime checks at every privileged boundary."
  - `repository/docs/ROADMAP.md`: "**Privilege-aware model gateway** (Anthropic / OpenAI / Ollama) with advice-boundary and posture gates before every call."
- **Delivered by:**
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Bring your own model keys

Users can provide model keys, encrypted per user with AES-256-GCM.

- **Sources:**
  - `repository/docs/ROADMAP.md`: "**BYO model keys**, AES-256-GCM-encrypted per user."
- **Delivered by:** _no linked components_

## Importable skills and module runtimes

The workspace supports first-party native modules and a prompt runtime for importing SKILL.md files from the Lawve catalogue or public GitHub repositories.

- **Sources:**
  - `repository/docs/ROADMAP.md`: "**Two module runtimes:** first-party native modules, and a `prompt` runtime for `SKILL.md` imports from the Lawve catalogue or any public GitHub repo."
  - `repository/docs/ROADMAP.md`: "**Module catalogue + add-skill trust ceremony** with declared/granted capabilities and `module.json` validation."
- **Delivered by:**
  - `backend/app/api/lawve_import::GitHubDraftRequest`, matched on name "git" in GitHubDraftRequest; name "hub" in GitHubDraftRequest; path "lawve" in backend/app/api/lawve_import; +1 more
  - `backend/app/api/lawve_import::GitHubSkillRequest`, matched on name "git" in GitHubSkillRequest; name "hub" in GitHubSkillRequest; path "lawve" in backend/app/api/lawve_import; +1 more

## Source-anchored documents

Loaded documents receive server-known source anchors independent of the model, with an optional quote_found_in_source flag.

- **Sources:**
  - `repository/docs/ROADMAP.md`: "**Source anchors v1.** Server-known anchors for every loaded document, independent of the model; optional `quote_found_in_source` flag."
- **Delivered by:**
  - `backend/app/core/source_anchors::quote_found_in_source`, matched on name "quote_found_in_source" in backend/app/core/source_anchors.py; name "quote" in quote_found_in_source; name "found" in quote_found_in_source; +1 more
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Sign-off and optional supervisor review

Authors can record signed, signed_with_observations, or rejected sign-off; an optional firm-mode supervisor review provides a second pair of eyes.

- **Sources:**
  - `repository/docs/ROADMAP.md`: "**Professional Sign-Off.** Author records `signed` / `signed_with_observations` / `rejected`."
  - `repository/docs/ROADMAP.md`: "**Supervisor Review** — an optional firm-mode second pair of eyes; does not compete with author sign-off."
- **Delivered by:** _no linked components_

## Reviewable AI edits

AI-proposed edits can be accepted or rejected by a human.

- **Sources:**
  - `repository/docs/ROADMAP.md`: "**Inline tracked changes** — AI-proposed edits accepted or rejected by a human."
- **Delivered by:**
  - `frontend/src/modules/document_edit/trackedChanges::applyProposedEditToEditor`, matched on name "propos" in applyProposedEditToEditor; name "edit" in applyProposedEditToEditor; path "chang" in frontend/src/modules/document_edit/trackedChanges; +5 more
  - `backend/app/modules/document_edit/pipeline::propose_edits.user_prompt`, matched on named by the model while reading the business documents
  - `backend/app/modules/document_edit/prompts::_COMMON_INSTRUCTION`, matched on named by the model while reading the business documents

## Tamper-evident audit and export

A hash-chained audit log has a third-party verification endpoint. Export ZIPs include sign-off and review records and a reconstruction timeline.

- **Sources:**
  - `repository/docs/ROADMAP.md`: "**Export Gating v1.1.** Export ZIP carries documents, artifacts with `signoff_status` + `signoff_hash_matches`, `signoffs.json`, `reviews.json`, and a reconstruction timeline."
  - `repository/docs/ROADMAP.md`: "**Audit reconstruction.** Ordered timeline merged from audit, state-machine, and advice-boundary sources."
  - `repository/docs/ROADMAP.md`: "**Hash-chained audit log** with a third-party verify endpoint that recomputes every link and reports the head plus any breaks."
- **Delivered by:**
  - `backend/app/core/exports::build_matter_export`, matched on name "signoff_hash_matches" in the code of backend/app/core/exports.py

## Matter-level access isolation

Matter routes scope access to the owning user, and cross-user, archived, or missing matters return 404 so another user's matter slug is not disclosed.

- **Sources:**
  - `repository/docs/THREAT_MODEL.md`: "Cross-user, archived, and missing all return **404, not 403**, so another user's slug never leaks (same file)."
- **Delivered by:**
  - `backend/tests/dormant/test_state_machine_api_security::test_assert_instance_access_matter_scope_cross_user_404`, matched on name "cros" in test_assert_instance_access_matter_scope_cross_user_404; name "acces" in test_assert_instance_access_matter_scope_cross_user_404; name "scope" in test_assert_instance_access_matter_scope_cross_user_404
  - `backend/tests/dormant/test_state_machine_api_security::test_assert_instance_access_matter_scope_archived_404`, matched on name "archiv" in test_assert_instance_access_matter_scope_archived_404; name "acces" in test_assert_instance_access_matter_scope_archived_404; name "scope" in test_assert_instance_access_matter_scope_archived_404

## Governed skill and module execution

Imported skills become governed drafts rather than executable scripts; runtime model calls and tool invocations require matching grants, and the admission ceremony enforces an inspection flow.

- **Sources:**
  - `repository/docs/THREAT_MODEL.md`: "Admission runs a trust-ceremony state machine; `grant` is valid only from `GRANTED`, so an admin cannot skip the 7-step inspection — `trust_ceremony.py`."
  - `repository/docs/THREAT_MODEL.md`: "Runtime enforcement: a model call or tool invocation by a `(plugin, skill)` pair needs the matching grant; a missing one raises `CapabilityDenied` and writes a denial audit row — `capabilities.py`, `model_gateway.py`."
- **Not in the sources:** The quotes do not say imported skills become drafts rather than executable scripts.
- **Delivered by:**
  - `backend/app/core/capabilities::CapabilityDenied`, matched on name "CapabilityDenied" in backend/app/core/capabilities.py
  - `backend/tests/test_capabilities::test_require_capability_raises_when_missing`, matched on name "require" in test_require_capability_raises_when_missing; name "miss" in test_require_capability_raises_when_missing; name "rais" in test_require_capability_raises_when_missing; +2 more
  - `backend/tests/test_phase1_runtime::test_check_or_block_denied_writes_dual_audit_and_raises`, matched on name "deni" in test_check_or_block_denied_writes_dual_audit_and_raises; name "writ" in test_check_or_block_denied_writes_dual_audit_and_raises; name "rais" in test_check_or_block_denied_writes_dual_audit_and_raises; +2 more
  - `backend/tests/test_mcp_host::test_invoke_tool_capability_denied_raises`, matched on name "deni" in test_invoke_tool_capability_denied_raises; name "rais" in test_invoke_tool_capability_denied_raises; name "tool" in test_invoke_tool_capability_denied_raises; +2 more

## Provider-key and local-model options

Users can bring their own provider keys, which are encrypted at rest and held only for a call; mixed-posture matters can route to a registered on-premises Ollama provider.

- **Sources:**
  - `repository/docs/THREAT_MODEL.md`: "Local-model path: a `B_mixed` matter routes to a registered Ollama provider when one exists, keeping the call on-premises — `_select_provider`."
- **Not in the sources:** The quotes do not say users can bring provider keys, or that keys are encrypted at rest and held only for a call.
- **Delivered by:**
  - `backend/tests/test_smoke_evals::TestPostureRouting.test_b_mixed_prefers_local_for_frontier_models`, matched on name "mixed" in TestPostureRouting.test_b_mixed_prefers_local_for_frontier_models; name "local" in TestPostureRouting.test_b_mixed_prefers_local_for_frontier_models; name "posture" in TestPostureRouting.test_b_mixed_prefers_local_for_frontier_models; +1 more
  - `backend/tests/test_smoke_evals::TestPostureRouting.test_b_mixed_without_local_falls_back_to_keyed`, matched on name "mixed" in TestPostureRouting.test_b_mixed_without_local_falls_back_to_keyed; name "local" in TestPostureRouting.test_b_mixed_without_local_falls_back_to_keyed; name "posture" in TestPostureRouting.test_b_mixed_without_local_falls_back_to_keyed; +1 more
  - `backend/tests/test_openrouter_provider::TestGatewayOpenRouter.test_b_mixed_prefers_local_for_openrouter_models`, matched on name "mixed" in TestGatewayOpenRouter.test_b_mixed_prefers_local_for_openrouter_models; name "local" in TestGatewayOpenRouter.test_b_mixed_prefers_local_for_openrouter_models; name "rout" in TestGatewayOpenRouter.test_b_mixed_prefers_local_for_openrouter_models; +2 more
  - `frontend/src/auth/Settings::SettingsKeys`, matched on named by the model while reading the business documents
  - `frontend/src/auth/Settings::DefaultModelPicker`, matched on named by the model while reading the business documents
  - `frontend/src/auth/Settings::ProviderStatus`, matched on named by the model while reading the business documents

## Optional document pseudonymisation

Before a document body is sent to a provider, optional best-effort pseudonymisation can tokenise listed identifiers and use NER.

- **Sources:**
  - `repository/docs/THREAT_MODEL.md`: "Optional pseudonymisation before a body is sent: tokenises PII (UK postcodes, NI numbers, GBP amounts, plus NER) — `backend/app/modules/anonymisation/`."
  - `repository/docs/THREAT_MODEL.md`: "Opt-in, best-effort, not a guarantee."
- **Delivered by:**
  - `backend/app/modules/anonymisation/mapping::tokenise`, matched on name "tokenise" in tokenise; path "anonymisation" in backend/app/modules/anonymisation/mapping; module "gbp" in module backend/app/modules/anonymisation; +6 more
  - `backend/app/modules/anonymisation/pipeline::_run_claude.user_prompt`, matched on named by the model while reading the business documents
  - `backend/app/modules/anonymisation/prompts::CLAUDE_ANON_SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Tamper-evident audit trail

Audit entries are append-only and hash-linked, with independent verification and a read-only chain-head fingerprint that can help detect a rewritten trail.

- **Sources:**
  - `repository/docs/THREAT_MODEL.md`: "A read-only endpoint exposes the chain head as a matter fingerprint."
  - `repository/docs/THREAT_MODEL.md`: "A head recorded outside the deployment can later be used to detect a rewritten trail — `matters.py`."
  - `repository/docs/THREAT_MODEL.md`: "`audit_entries` is append-only: a Postgres trigger (`enforce_audit_worm`) raises on any UPDATE or DELETE — `0011_audit_worm.py`, `models/audit.py`."
- **Not in the sources:** The quotes do not say the audit trail is independently verified.
- **Delivered by:**
  - `backend/alembic/versions/0011_audit_worm::upgrade`, matched on path "0011_audit_worm.py" in backend/alembic/versions/0011_audit_worm.py
  - `backend/tests/test_audit_worm::test_update_audit_entry_is_blocked_by_trigger`, matched on name "trigg" in test_update_audit_entry_is_blocked_by_trigger; name "update" in test_update_audit_entry_is_blocked_by_trigger; path "worm" in backend/tests/test_audit_worm; +2 more
  - `backend/tests/test_audit_worm::test_delete_audit_entry_is_blocked_by_trigger`, matched on name "trigg" in test_delete_audit_entry_is_blocked_by_trigger; name "delete" in test_delete_audit_entry_is_blocked_by_trigger; path "worm" in backend/tests/test_audit_worm; +2 more

## Revocable server-side sessions

Sessions are backed by a server-side access-token table, enabling real revocation rather than relying only on client-side state.

- **Sources:**
  - `repository/docs/TRUST.md`: "Sessions are backed by a server-side `access_token` table — revocation is real, not just client-side."
- **Delivered by:** _no linked components_

## Encrypted bring-your-own provider keys

Users can add Anthropic or OpenAI keys; keys are encrypted and decrypted only when needed for a call, and are never logged.

- **Sources:**
  - `repository/docs/TRUST.md`: "**BYO provider keys.** Each user adds their Anthropic or OpenAI key under Settings → API keys; the gateway reads it for every call on their matters."
  - `repository/docs/TRUST.md`: "Keys are stored AES-256-GCM-encrypted under a master key from env var (`LEGALISE_KEY_ENCRYPTION_SECRET`, 32-byte hex), decrypted only at call time and never logged."
- **Delivered by:**
  - `backend/app/core/encryption::backend/app/core/encryption.py`, matched on name "LEGALISE_KEY_ENCRYPTION_SECRET" in the code of backend/app/core/encryption.py
  - `frontend/src/auth/Settings::SettingsKeys`, matched on named by the model while reading the business documents

## Per-user matter privacy

Matter slugs are unique per user, and cross-user reads return 404 so another user cannot discover a matter by its slug.

- **Sources:**
  - `repository/docs/TRUST.md`: "**Slug tenancy.** Matter slugs are unique per user, not globally."
  - `repository/docs/TRUST.md`: "Cross-user reads return 404 (not 403) so user A cannot learn that user B holds a matter at a given slug."
- **Delivered by:** _no linked components_

## Cross-instance auth throttling

Unauthenticated authentication requests are limited per IP using a Postgres-backed sliding window, so limits hold across instances.

- **Sources:**
  - `repository/docs/TRUST.md`: "**Abuse throttling.** The unauthenticated auth surface is per-IP rate limited: 5 registrations and 10 verification-email / password-reset requests per IP per hour, via a sliding window recomputed from Postgres (no Redis counter, so the limit holds across instances)."
- **Delivered by:**
  - `backend/tests/test_auth_rate_limit::test_register_window_slides_without_sleeping`, matched on name "slid" in test_register_window_slides_without_sleeping; name "window" in test_register_window_slides_without_sleeping; path "rate" in backend/tests/test_auth_rate_limit; +2 more
  - `backend/tests/test_auth_rate_limit::test_forgot_password_throttles_but_reset_password_does_not`, matched on name "throttl" in test_forgot_password_throttles_but_reset_password_does_not; name "reset" in test_forgot_password_throttles_but_reset_password_does_not; name "password" in test_forgot_password_throttles_but_reset_password_does_not; +3 more
  - `backend/tests/test_auth_rate_limit::test_request_verify_token_throttles`, matched on name "throttl" in test_request_verify_token_throttles; name "request" in test_request_verify_token_throttles; path "rate" in backend/tests/test_auth_rate_limit; +2 more

## Matter-first AI workspace

Legalise combines matter-scoped AI assistance with a model gateway, privilege-posture access controls, audit logging, and governed skill imports.

- **Sources:**
  - `repository/docs/TRUST.md`: "A matter-first AI workspace with a model gateway, a privilege-posture access control, an audit log, and a governed skill-import path (the Lawve catalogue or any public GitHub repo with a `SKILL.md`)."
  - `repository/docs/TRUST.md`: "The assistant is scoped to one matter and cannot see others, and works under a token budget that can truncate."
- **Delivered by:**
  - `backend/app/api/lawve_import::GitHubSkillRequest`, matched on name "git" in GitHubSkillRequest; name "hub" in GitHubSkillRequest; path "lawve" in backend/app/api/lawve_import; +1 more
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Traceable AI activity

Legalise records what the AI saw and did, which permission allowed it, and which human remained accountable; model-backed runs record hashes and call metadata rather than storing prompts and responses.

- **Sources:**
  - `repository/docs/TRUST.md`: "Legalise records what the AI saw, what it did, which permission allowed it, and which human stayed accountable."
  - `repository/docs/TRUST.md`: "Model-backed runs add `model.call` rows carrying `model_used`, `prompt_hash`, `response_hash`, `token_count`, and `latency_ms` — the prompt and response themselves are **not** stored, only their SHA-256 hashes."
- **Delivered by:**
  - `frontend/src/matter/tabs/AssistantTab::AssistantSawPanel`, matched on named by the model while reading the business documents

## Governed skill imports

Skills are imported at a pinned commit and each invocation is audited, making it possible to review the skill version and identify which skills ran against which matters.

- **Sources:**
  - `repository/docs/TRUST.md`: "`SKILL.md` is the review unit: plain-text frontmatter (`name`, `description`, optional `argument-hint`) and a prompt body, both exposed through the installed-skills page so a firm's tech team can review what will run."
  - `repository/docs/TRUST.md`: "Skills import at a **pinned commit SHA** in the manifest's `source_url`."
  - `repository/docs/TRUST.md`: "Reviewing a skill means reviewing its `SKILL.md` at that SHA; updating it is a fresh import through the trust ceremony, so a prompt change can never reach the runtime silently."
  - `repository/docs/TRUST.md`: "Every invocation is audited (`module.capability.invoked` plus the gateway's `model.call`), so "which skills ran against which matters?" is answerable from the log."
- **Delivered by:**
  - `frontend/src/matter/GenericSkillRunner::GenericSkillRunner`, matched on named by the model while reading the business documents
  - `frontend/src/modules-v2/LawveImport::LawveImport`, matched on named by the model while reading the business documents

## Governed AI-assisted legal work

Matter policies gate model and skill calls; AI prepares outputs with document citations, and a named person reviews and signs off.

- **Sources:**
  - `repository/README.md`: "Legalise is a self-hosted workspace and reference implementation: matter policy gates model and skill calls, AI output remains a draft until named human sign-off, and actions and refusals enter a database-enforced hash chain."
  - `repository/README.md`: "AI prepares an output inside a matter and cites the documents used."
  - `repository/README.md`: "A named person reviews it and records a decision."
- **Delivered by:**
  - `backend/tests/test_openrouter_provider::TestProviderForModelRouting.test_catalog_reference_model_policy`, matched on name "reference" in TestProviderForModelRouting.test_catalog_reference_model_policy; name "policy" in TestProviderForModelRouting.test_catalog_reference_model_policy; description "self" in its description
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

## Auditable, verifiable matter exports

Matter actions are recorded in a hash-chained audit log, and exported matter packs include the record and a standalone verifier that can detect edited, removed, or reordered entries.

- **Sources:**
  - `repository/README.md`: "Matter actions handled by Legalise write to an append-only, hash-chained audit log."
  - `repository/README.md`: "Every exported matter pack includes `audit_chain.json` and a standalone, standard-library verifier."
  - `repository/README.md`: "The verifier exits non-zero if an entry was edited, removed, or reordered."
- **Delivered by:**
  - `backend/tests/test_export_audit_chain::test_standalone_verifier_recipe_matches_app_recipe`, matched on name "standalone" in test_standalone_verifier_recipe_matches_app_recipe; name "verifi" in test_standalone_verifier_recipe_matches_app_recipe; path "chain" in backend/tests/test_export_audit_chain

## Coverage

- **Statements linked to code:** 112 of 167 · rule: 63/106 · usp: 49/61
- **Artifacts reached from the business:** 123 of 4179 linkable artifacts in the scan
- **How the links were made:** candidates from names, paths, routes and endpoints in your own code, confirmed by the model.

### Reach by area

- Tests: 56 of 1638
- App: 35 of 1231
- Matter: 5 of 267
- Api: 1 of 163
- Alembic: 3 of 137
- Document edit: 4 of 121
- Modules v2: 1 of 80
- Assistant: 4 of 76
- Ui: 0 of 53
- Auth: 4 of 45
- Contrib: 0 of 44
- Demo: 0 of 38
- Anonymisation: 4 of 37
- Other: 0 of 34
- E2e: 0 of 28
- Chronology: 2 of 27
- Admin: 0 of 23
- Landing: 0 of 16
- Contract review: 1 of 13
- Document preview: 0 of 13
- Scripts: 0 of 13
- Pre motion: 0 of 12
- Evals: 2 of 10
- App Home: 0 of 9
- Example tab: 0 of 9
- Router: 0 of 9
- Worker: 1 of 9
- Main: 0 of 6
- App Shell: 0 of 4
- Auth Gate: 0 of 3
- Drawer Context: 0 of 3
- Help: 0 of 3
- App Home.test: 0 of 2
- Init: 0 of 1
- Og src: 0 of 1
- Test: 0 of 1

### Linked to nothing (55)

- **usp** Legible human accountability: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Auditable AI calls: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Fail-closed deletion: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Legible authorship and sign-off with an audit hash chain: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Bring your own key without intermediation: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Verifiable, matter-scoped audit trail: 2 candidate(s) were offered and the model confirmed none of them.
- **usp** Full workspace for self-hosted deployments: The only words that matched a name, path or route are too short to mean one thing (full, host, self), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Open-source UK legal-AI workspace: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Bring your own model keys: The only words that matched a name, path or route are too short to mean one thing (key), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Sign-off and optional supervisor review: The only words that matched a name, path or route are too short to mean one thing (doe, firm, mode, pair), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Revocable server-side sessions: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Per-user matter privacy: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Planned: The record and UI/exports must disclose when the signer is also the author; self-signing must not be hidden.: The only words that matched a name, path or route are too short to mean one thing (drop, self), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Planned: Chat is scoped to one matter and cannot access other matters; there is no workspace-global or cross-matter chat.: 8 candidate(s) were offered and the model confirmed none of them.
- **rule** Planned: The governed chat turn is limited to one model call and one tool round-trip; do not replace it with an autonomous agent loop without redesigning the audit story.: 6 candidate(s) were offered and the model confirmed none of them.
- **rule** Planned: Updating a skill requires a fresh import through the ceremony; permission-expanding manifest updates require a new ceremony.: No artifact NAME, path, route or endpoint matches a word that is specific to this statement; "skill" are words your playbook uses throughout. It may be a rule about how people work rather than about what the product does.
- **rule** Embedding matter content must run in-tenant; do not send it through a third-party embeddings API.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Keep provenance grades distinct and do not render a grade as proving more than it does.: The only words that matched a name, path or route are too short to mean one thing (doe, keep, rend, stat, turn), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Audit records must identify the model that served the call and keep the requested model separately.: 4 candidate(s) were offered and the model confirmed none of them.
- **rule** Audit rows must not contain prompt or response bodies; they use hashes instead.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** A tombstoned matter must reject uploads and reindexing.: No artifact NAME, path, route or endpoint in the codebase matches any word in it. It may be a rule about how people work rather than about what the product does.
- **rule** A deletion must not be reported as successful unless storage deletion happened; its audit row must only exist if deletion happened.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Magic link can create an account, but the feature is disabled by default and must be deliberately enabled.: 8 candidate(s) were offered and the model confirmed none of them.
- **rule** Matter-scoped routes check that the user owns the matter.: The only words that matched a name, path or route are too short to mean one thing (rout, scop, unit), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** When a module manifest update expands permissions, the permissions require a new trust ceremony.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** Supported providers are Anthropic, OpenAI, OpenRouter, Ollama, and the deterministic `stub-echo` provider.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Every legal assertion must cite authority: statutes by short title and section, rules by CPR Part, and cases by neutral citation.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** A skill’s frontmatter must declare what it reads and writes, and it must not ask users to run scripts.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** Citations must be verified manually by the author, including citations drafted with AI assistance; AI-fabricated authority can result in a catalogue listing being pulled.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** A catalogue listing is not an endorsement, and every skill output is a draft for solicitor review.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** A signature records professional ownership of the output; it is not a claim that Legalise certifies the legal position.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** Users provide their own Anthropic or OpenAI key; privileged content is not sent through a key controlled by the operator.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Legalise does not provide model access.: The only words that matched a name, path or route are too short to mean one thing (doe), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Every conversation belongs to one matter, one posture, and one audit log.: The only words that matched a name, path or route are too short to mean one thing (chat, file, log), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** A matter-scoped route resolves a matter by both its slug and the owning user's identity; cross-user, archived, and missing matters return 404 rather than 403.: The only words that matched a name, path or route are too short to mean one thing (cros, file, leak, miss, same, scop, slug), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** One deployment is one workspace; do not run multiple untrusting organisations on a single deployment.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Matter slugs are unique per user. Cross-user reads return 404 rather than 403.: The only words that matched a name, path or route are too short to mean one thing (cros, hold, slug), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** The current release does not include prompt-injection scanning, automated `SKILL.md` linting, organisation-level skill allowlists, or per-workspace enable/disable policy.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Stored prompts and responses are not yet application-layer encrypted.: The only words that matched a name, path or route are too short to mean one thing (stor), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Legalise does not claim certifications it does not hold; no certification had been awarded as of the evaluation release.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** Security issues can be reported by email or through GitHub Security Advisories. Researchers are asked to allow 90 days before public disclosure, longer for issues affecting deployed users; there is no paid bug bounty.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** Every artefact is a draft for solicitor review.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** The evaluation release must not be used for live client matters.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** The firm using Legalise is the controller and accountable party; solicitors remain personally accountable to the SRA.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** Legalise is not a substitute for client KYC, conflict checks, or the firm's money-laundering obligations.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** The matter's privilege posture is read from the database at call time, and posture changes are audited.: 3 candidate(s) were offered and the model confirmed none of them.
- **rule** Model-backed runs store prompt and response hashes, not the prompts or responses themselves.: The only words that matched a name, path or route are too short to mean one thing (add, back, sha, stor), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** A self-hosted deployment requires the operator to supply model-provider credentials; Legalise does not bundle or resell model access.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** A deployment is one workspace; the beta has no organisation or multi-tenant model.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Legalise is not a regulated reserved-activities provider, a court-filing platform, or a source of legal advice.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** AI output remains a draft until a named person records a review decision; the decision pins the reviewed output by hash.: 3 candidate(s) were offered and the model confirmed none of them.
- **rule** Users bring their own model keys; Legalise does not provide model access.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** Skills imported into a matter must pass the admission flow and receive matter-level permissions before they can run.: 2 candidate(s) were offered and the model confirmed none of them.
- **rule** Legalise is not for live client matters and is not legal advice or a law firm.: This rule says of itself that no machine can check it, so no code implements it and anything the words matched would be a coincidence. Mark it verifiable to have it searched for.
- **rule** Self-hosting is the supported path; the hosted backend is off.: The only words that matched a name, path or route are too short to mean one thing (host, path, self), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.

## Gaps

- ⚠️ Rule "Skill imports are treated as governed module drafts; scripts…" was dropped: no grounded source.
