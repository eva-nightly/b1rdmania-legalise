# Business rules

_Each rule is sourced verbatim, marked verifiable (yes/no), and linked to the components it governs._

### Rule 1

Do not present AI output on legal matters as final legal advice.

- **Verifiable:** ✅ yes
- **Sources:**
  - `business.md`: "AI output on legal matters is traceable, reviewable and never presented as final legal advice."
- **Components:**
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

### Rule 2

Production model access requires the user to provide a provider key; production does not use a server-paid key.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-001-byo-model-keys.md`: "ADR-001 — BYO model keys only; no server-paid keys in production"
  - `repository/docs/adr/ADR-001-byo-model-keys.md`: "**Status:** Accepted, enforced in code."
  - `repository/docs/adr/ADR-001-byo-model-keys.md`: "Every user brings their own Anthropic/OpenAI key, stored AES-256-GCM encrypted per user (`backend/app/core/user_keys.py`), decrypted only at call time, never logged."
  - `repository/docs/adr/ADR-001-byo-model-keys.md`: "In production, a missing user key raises `ProviderKeyMissing` (`backend/app/core/model_gateway.py:446`), routers translate it to a 422 with a UI nudge, and a `…model.key_missing` audit row is written."
  - `repository/docs/adr/ADR-001-byo-model-keys.md`: "This is a repo non-negotiable ("no server-paid model keys in prod")."
- **Components:**
  - `backend/app/core/user_keys::ProviderKeyMissing`, matched on name "ProviderKeyMissing" in backend/app/core/user_keys.py
  - `backend/tests/test_openrouter_provider::TestGatewayOpenRouter.test_no_user_key_raises_provider_key_missing`, matched on name "miss" in TestGatewayOpenRouter.test_no_user_key_raises_provider_key_missing; name "rais" in TestGatewayOpenRouter.test_no_user_key_raises_provider_key_missing; name "gateway" in TestGatewayOpenRouter.test_no_user_key_raises_provider_key_missing; +2 more
  - `frontend/src/auth/Settings::SettingsKeys`, matched on named by the model while reading the business documents

### Rule 3

When a user key is missing, a keyless no-hits turn persists the message and returns an honestly labelled no-model reply rather than losing the message.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-001-byo-model-keys.md`: "In production, a missing user key raises `ProviderKeyMissing` (`backend/app/core/model_gateway.py:446`), routers translate it to a 422 with a UI nudge, and a `…model.key_missing` audit row is written."
  - `repository/docs/adr/ADR-001-byo-model-keys.md`: "**Do not treat the keyless fallback as a bug or replace it with a hard error.** It is the demo path, the fork cold-start path, and part of the tested contract."
  - `repository/docs/adr/ADR-001-byo-model-keys.md`: "Its outputs are honestly labelled ("extract, no model", echo labelled as echo) — keep the labelling; the honesty is the feature."
- **Not in the sources:** The quotes do not say that a no-hits turn persists the message.
- **Components:**
  - `backend/tests/test_assistant_pipeline_turn::TestAssistantPipeline.test_keyless_question_with_no_retrieval_persists_no_model_reply`, matched on name "reply" in TestAssistantPipeline.test_keyless_question_with_no_retrieval_persists_no_model_reply; name "keyles" in TestAssistantPipeline.test_keyless_question_with_no_retrieval_persists_no_model_reply; name "persist" in TestAssistantPipeline.test_keyless_question_with_no_retrieval_persists_no_model_reply; +3 more
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

### Rule 4

Audit entries and audit-chain rows cannot be updated or deleted through the application; the trail is tamper-evident, not tamper-proof.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "The product's entire claim is that the audit trail is a *record*, not a log: "every step writes to an audit log the application cannot edit or delete" (README)."
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "**WORM trigger** (migration `0011_audit_worm.py`): a Postgres trigger rejects UPDATE and DELETE on `audit_entries` for every role."
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "**Hash chain** (migration `0030_audit_hash_chain.py`): an append-only `audit_chain` table, one row per audit row, written synchronously by an `AFTER INSERT` trigger."
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "`audit_chain` has its own WORM trigger and `ON DELETE RESTRICT` FK."
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "Honest limit, stated everywhere it matters: this is tamper-**evident**, not tamper-proof."
  - `repository/docs/adr/ADR-002-audit-hash-chain-worm.md`: "A DB superuser with trigger access can rewrite unanchored history."
- **Components:**
  - `backend/alembic/versions/0011_audit_worm::upgrade`, matched on path "0011_audit_worm.py" in backend/alembic/versions/0011_audit_worm.py
  - `backend/alembic/versions/0030_audit_hash_chain::upgrade`, matched on path "0030_audit_hash_chain.py" in backend/alembic/versions/0030_audit_hash_chain.py

### Rule 5

Planned: A signer may sign their own work by default; firms can require the author and signer to differ. Rejecting one's own work remains allowed.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "**By default, an author MAY sign their own work** — the design target is the sole practitioner."
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "Firms needing four-eyes set `SIGNOFF_AUTHOR_MUST_DIFFER` (default `false`, `config.py:99`): signing your own work raises `AuthorCannotSign` (403) — **rejecting your own work is always allowed** (blocking self-rejection would be perverse)."
- **Components:**
  - `backend/app/core/config::Settings`, matched on path "config.py" in backend/app/core/config.py
  - `backend/app/core/signoff::AuthorCannotSign`, matched on name "AuthorCannotSign" in backend/app/core/signoff.py; name "author" in AuthorCannotSign; name "cannot" in AuthorCannotSign; +2 more
  - `backend/tests/test_signoff_api::test_author_must_differ_still_allows_self_rejection`, matched on name "rejection" in test_author_must_differ_still_allows_self_rejection; name "author" in test_author_must_differ_still_allows_self_rejection; name "allow" in test_author_must_differ_still_allows_self_rejection; +3 more

### Rule 6

Planned: The record and UI/exports must disclose when the signer is also the author; self-signing must not be hidden.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "But the record never hides it: `signer_is_author` (computed against `artifact.created_by_id`, `signoff.py:264`) is written into the audit payload and rendered in UI/exports as "author — self-signed, not independent review"."
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "**Never drop or default-hide `signer_is_author`** from payloads, UI, or exports."
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "Hiding self-signing converts the record from honest to misleading."
- **Components:** _no linked components_

### Rule 7

Planned: An implausibly fast sign-off is recorded as a flag, not blocked.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "**Rubber-stamp detection (M13):** first open of a sign surface writes an idempotent `output.review.opened` row; review latency is derived at read time; an implausibly fast sign-off is flagged `implausible_speed` on the payload — **recorded, not blocked**."
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "**Do not make M13 blocking.** It is deliberately record-not-block: the product's stance is legibility over enforcement (a blocked signer just waits out a timer; a *flagged* signer is visible to their supervisor forever)."
- **Components:**
  - `backend/tests/test_supervision_legibility::test_fast_sign_after_open_is_flagged_implausible`, matched on name "flagg" in test_fast_sign_after_open_is_flagged_implausible; name "implausible" in test_fast_sign_after_open_is_flagged_implausible; name "fast" in test_fast_sign_after_open_is_flagged_implausible; +1 more
  - `backend/app/core/signoff::implausible_speed_threshold_seconds`, matched on name "speed" in implausible_speed_threshold_seconds; name "implausible" in implausible_speed_threshold_seconds; description "review" in its description

### Rule 8

Planned: Every reviewable output must have its exact output hash-pinned at decision time, and prior sign-off decisions must remain in the history.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "Each sign-off **pins the exact output by hash** (SHA-256 of canonical `{artifact_id, kind, payload}`) and is append-only (a new decision never mutates a prior one; the live decision derives from newest row)."
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "**Never make sign-offs mutable or collapse the history to "latest wins" at the storage layer.** Derive-latest at read time is the pattern."
  - `repository/docs/adr/ADR-003-author-signer-legibility.md`: "**Do not let any new output path (new artifact kinds, external packs, chat "save as draft" when built) bypass sign-off/pinning.** Every reviewable output must be hash-pinned at decision time."
- **Components:**
  - `backend/tests/test_signoff_api::test_append_only_history_marks_only_latest_current`, matched on name "append" in test_append_only_history_marks_only_latest_current; name "latest" in test_append_only_history_marks_only_latest_current; name "history" in test_append_only_history_marks_only_latest_current
  - `backend/tests/test_signoff_api::test_hash_pins_canonical_payload`, matched on name "pin" in test_hash_pins_canonical_payload; name "canonical" in test_hash_pins_canonical_payload; name "payload" in test_hash_pins_canonical_payload

### Rule 9

Planned: Chat is scoped to one matter and cannot access other matters; there is no workspace-global or cross-matter chat.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-004-matter-first.md`: "**Chat is scoped to one matter and cannot see others.** Context is assembled per turn: matter spine (document *index* — titles not bodies, capped), chronology digest, recent messages (rolling summary + cap), and audited retrieval hits (ADR-006), under a token budget."
  - `repository/docs/adr/ADR-004-matter-first.md`: "There is deliberately no cross-matter or workspace-level chat."
  - `repository/docs/adr/ADR-004-matter-first.md`: "**Do not add a workspace-global or cross-matter chat.** It instantly breaks the isolation claim ("the assistant is scoped to one matter and can't see others" — README question 1), un-scopes the audit story, and moves the product into the commodity lane where it loses."
- **Components:** _no linked components_

### Rule 10

Planned: The governed chat turn is limited to one model call and one tool round-trip; do not replace it with an autonomous agent loop without redesigning the audit story.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-004-matter-first.md`: "The turn loop is deliberately a **single governed turn** (one model call + one tool round-trip), not a multi-step agent harness."
  - `repository/docs/adr/ADR-004-matter-first.md`: "**Do not replace the single governed turn with an autonomous agent loop** without redesigning the audit story first."
  - `repository/docs/adr/ADR-004-matter-first.md`: "Every additional autonomous hop is an unrecorded decision unless the substrate grows with it."
- **Components:** _no linked components_

### Rule 11

Planned: Skills may arrive through the Lawve catalogue or a public GitHub repository containing a SKILL.md, and each import must be pinned to a commit SHA.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-005-skills-import-only.md`: "Skills arrive **only** via import, from two sources: the Lawve catalogue (`backend/app/core/lawve_import.py`, list + draft) and any public GitHub repo with a `SKILL.md` (`backend/app/core/github_import.py`)."
  - `repository/docs/adr/ADR-005-skills-import-only.md`: "Every import is **pinned to a commit SHA** (`_resolve_ref` resolves branch/tag → SHA; the SHA lands in the manifest `source_url`)."
  - `repository/docs/adr/ADR-005-skills-import-only.md`: "**Do not add an unpinned import path** (floating branch, "latest", direct paste-without-provenance)."
- **Components:**
  - `backend/app/core/github_import::_resolve_ref`, matched on name "_resolve_ref" in backend/app/core/github_import.py; name "ref" in _resolve_ref; name "resolve" in _resolve_ref; +6 more
  - `backend/app/core/lawve_import::_resolve_ref`, matched on name "_resolve_ref" in backend/app/core/lawve_import.py; name "ref" in _resolve_ref; name "resolve" in _resolve_ref; +5 more

### Rule 12

Planned: Updating a skill requires a fresh import through the ceremony; permission-expanding manifest updates require a new ceremony.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-005-skills-import-only.md`: "Updating a skill is a fresh import through the ceremony — a prompt change can never reach the runtime silently."
  - `repository/docs/adr/ADR-005-skills-import-only.md`: "Permission-expanding manifest updates force a re-ceremony."
- **Components:** _no linked components_

### Rule 13

Planned: Do not reintroduce bundled or native legal skills, or allow arbitrary code imports for imported skills.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-005-skills-import-only.md`: "Imported skills run as **prompt-runtime** modules (`backend/app/core/prompt_runtime.py`): the SKILL.md body becomes the system prompt; **no arbitrary code import**."
  - `repository/docs/adr/ADR-005-skills-import-only.md`: "**Do not reintroduce bundled/native legal skills.** The −12.7k LOC deletion was a strategic decision, not tech debt cleanup."
  - `repository/docs/adr/ADR-005-skills-import-only.md`: "Bundling skills re-couples Legalise's credibility to skill content and breaks the regulator framing."
- **Components:**
  - `backend/tests/test_runtime::test_native_entrypoint_error_none_for_prompt_runtime`, matched on name "native" in test_native_entrypoint_error_none_for_prompt_runtime; name "prompt" in test_native_entrypoint_error_none_for_prompt_runtime; name "runtime" in test_native_entrypoint_error_none_for_prompt_runtime

### Rule 14

Embedding matter content must run in-tenant; do not send it through a third-party embeddings API.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-006-hybrid-local-retrieval.md`: "But the obvious fix (call a hosted embeddings API) breaks the privilege story: legal professional privilege can be waived by disclosure to a third party, and Legalise's TRUST.md §1 promise is "indexing privileged documents does not send text to a model provider"."
  - `repository/docs/adr/ADR-006-hybrid-local-retrieval.md`: "**Do not route embedding of matter content through any third-party API** (OpenAI embeddings, Voyage, Cohere, etc.)."
  - `repository/docs/adr/ADR-006-hybrid-local-retrieval.md`: "If a better embedder is needed, it must run in-tenant."
- **Components:** _no linked components_

### Rule 15

Every search must retain its per-turn retrieval.search audit row; it must not be removed or batched away.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-006-hybrid-local-retrieval.md`: "**Every search is audited:** each turn writes a `retrieval.search` row (query hashed, k, hit_count, document_ids) — "what did the AI see" is a precise per-turn trail, replayable not inferred."
  - `repository/docs/adr/ADR-006-hybrid-local-retrieval.md`: "**Do not remove the `retrieval.search` audit row or batch it away** — the per-turn evidence trail is a stated product promise ("What did it see?")."
- **Components:**
  - `backend/app/modules/assistant/pipeline::_audit_retrieval_search`, matched on name "hit_count" in the code of backend/app/modules/assistant/pipeline.py; name "search" in _audit_retrieval_search; name "retrieval" in _audit_retrieval_search; +3 more

### Rule 16

External matters must remain read-only, with no model calls or skills enabled.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "`backend/app/core/external_pack.py` (mounted at `/api/external`) ingests an external workspace export via an **adapter registry** (Mike first) into an **external matter that is read-only**: created `C_paused`, no model calls, no skills."
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "**Never make external matters writable / model-callable / skill-enabled.** Read-only C_paused is what makes the supervision independent of the tool being supervised."
- **Components:**
  - `backend/app/core/external_pack::ingest_external_pack`, matched on name "external_pack" in the code of backend/app/core/external_pack.py; name "ingest" in ingest_external_pack; name "pack" in ingest_external_pack; +2 more

### Rule 17

Grant verified_at_source only when a source hash, received document bytes, and a matching re-hash have all been checked.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "a Mike export post-#181), the document bytes ALSO travelled (ZIP present), and re-hashing them at ingest matched the claim."
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "**This is the only grade granted by an actual check.** A source hash without bytes can never earn it."
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "In particular: `verified_at_source` requires a check that actually ran (source hash + received bytes + match) — granting it on a manifest hash alone is the exact bug fixed in PR #256, and reintroducing it lets an importer mint "verified" from an unchecked self-asserted string."
- **Components:**
  - `backend/app/core/external_pack::MikeAdapter._match_bytes`, matched on name "mike" in MikeAdapter._match_bytes; name "match" in MikeAdapter._match_bytes; name "byte" in MikeAdapter._match_bytes; +1 more

### Rule 18

Keep provenance grades distinct and do not render a grade as proving more than it does.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "The grade states *which claim is being made*, never upgrades itself, and is surfaced on the register face."
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "**Never collapse the provenance grades**, and never let a grade render as more than it proved."
  - `repository/docs/adr/ADR-008-register-sidecar-provenance.md`: "The distinction IS the honesty of the register; blurring it is the one refactor that turns a register into marketing."
- **Components:** _no linked components_

### Rule 19

Audit records must identify the model that served the call and keep the requested model separately.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-009-model-gateway.md`: "**Audit-stamping contract:** the audit row records what actually happened — `model_used` = the model that *served* the call, `requested_model` kept separately, plus `provider`, prompt/response SHA-256 hashes (never the prompt/response bodies themselves), tokens, latency, posture."
  - `repository/docs/adr/ADR-009-model-gateway.md`: "**Never write an audit row describing a model call before/without the call resolving to an actual provider+model** — stamp what ran, not what was asked for."
  - `repository/docs/adr/ADR-009-model-gateway.md`: "Keep `requested_model` and `model_used` as separate fields."
- **Components:** _no linked components_

### Rule 20

Audit rows must not contain prompt or response bodies; they use hashes instead.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-009-model-gateway.md`: "**Audit-stamping contract:** the audit row records what actually happened — `model_used` = the model that *served* the call, `requested_model` kept separately, plus `provider`, prompt/response SHA-256 hashes (never the prompt/response bodies themselves), tokens, latency, posture."
  - `repository/docs/adr/ADR-009-model-gateway.md`: "**Do not store prompt/response bodies in audit rows.** Hash-only is the privacy contract (TRUST.md §8)."
- **Components:** _no linked components_

### Rule 21

When posture is C_paused, a model call must be rejected before any network traffic.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-009-model-gateway.md`: "Posture is read from the DB at call time (not caller-passed); `C_paused` raises `PrivilegePaused` before any network traffic; on `B_mixed` a registered local Ollama is preferred when a frontier model was requested."
- **Components:**
  - `backend/tests/test_smoke_evals::TestPostureRouting.test_c_paused_raises_privilege_paused`, matched on name "privilege" in TestPostureRouting.test_c_paused_raises_privilege_paused; name "paus" in TestPostureRouting.test_c_paused_raises_privilege_paused; name "posture" in TestPostureRouting.test_c_paused_raises_privilege_paused; +1 more

### Rule 22

A tombstoned matter must reject uploads and reindexing.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-010-fail-closed-deletes.md`: "Tombstoned matters reject uploads/reindex."
- **Components:** _no linked components_

### Rule 23

A deletion must not be reported as successful unless storage deletion happened; its audit row must only exist if deletion happened.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-010-fail-closed-deletes.md`: "A storage outage makes deletes fail loudly rather than lie — correct, but worth knowing when debugging "delete doesn't work" reports."
  - `repository/docs/adr/ADR-010-fail-closed-deletes.md`: "The audit row asserting deletion must only exist if deletion happened."
- **Components:** _no linked components_

### Rule 24

The retention sweeper defaults to dry-run; purging expired matters requires an explicit apply option.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-010-fail-closed-deletes.md`: "**Retention is enforced opt-in, dry-run by default:** the sweeper (`app.tools.retention_sweep`) defaults to dry-run; `--apply` purges expired matters via the shared tombstone path."
- **Components:**
  - `backend/app/tools/retention_sweep::run_retention_sweep`, matched on name "retention" in run_retention_sweep; name "sweep" in run_retention_sweep; path "tool" in backend/app/tools/retention_sweep; +2 more

### Rule 25

OpenRouter is BYO-key only; Legalise does not provide a server-side OpenRouter key.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-011-openrouter.md`: "**OpenRouter is a supported keyed provider** (`openrouter`), BYO-key only."
  - `repository/docs/adr/ADR-011-openrouter.md`: "There is no server-side OpenRouter key, not even the dev-only env fallback the other keyed providers have."
- **Components:**
  - `frontend/src/auth/Settings::SettingsKeys`, matched on named by the model while reading the business documents

### Rule 26

OpenRouter requests must carry the data-collection-deny setting, and users cannot configure that setting in v1.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-011-openrouter.md`: "**Privacy pin (not user-configurable in v1):** every request body carries `"provider": {"data_collection": "deny"}`, restricting OpenRouter's routing to upstream endpoints that neither train on nor retain prompts."
  - `repository/docs/adr/ADR-011-openrouter.md`: "Matter content must never reach a training/retention endpoint; this is the governance default, so there is no code path that omits it."
- **Components:**
  - `backend/app/providers/openrouter_provider::backend/app/providers/openrouter_provider.py`, matched on name "data_collection" in the code of backend/app/providers/openrouter_provider.py
  - `backend/tests/test_openrouter_provider::TestOpenRouterProvider.test_every_request_carries_data_collection_deny`, matched on name "data_collection" in the code of backend/tests/test_openrouter_provider.py; name "collection" in TestOpenRouterProvider.test_every_request_carries_data_collection_deny; name "deny" in TestOpenRouterProvider.test_every_request_carries_data_collection_deny; +4 more

### Rule 27

The model catalog is curated; users cannot enter a free-text model ID in v1.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-011-openrouter.md`: "The catalog stays curated (no free-text model field in v1), so every selectable id is one we have named and can reason about."
- **Components:**
  - `frontend/src/auth/Settings::DefaultModelPicker`, matched on named by the model while reading the business documents

### Rule 28

Citation behaviour is verified on the reference model only; other available models are not endorsed.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-011-openrouter.md`: "**Reference-model policy:** Legalise is built and tested against Claude Sonnet 5 (the recommended catalog entry)."
  - `repository/docs/adr/ADR-011-openrouter.md`: "Other models - including everything reachable through OpenRouter - run but are available, not endorsed."
  - `repository/docs/adr/ADR-011-openrouter.md`: "The picker carries one caveat line: citation behaviour is verified on the reference model only."
- **Components:**
  - `backend/tests/test_openrouter_provider::TestProviderForModelRouting.test_catalog_reference_model_policy`, matched on name "reference" in TestProviderForModelRouting.test_catalog_reference_model_policy; name "policy" in TestProviderForModelRouting.test_catalog_reference_model_policy; name "catalog" in TestProviderForModelRouting.test_catalog_reference_model_policy; +1 more
  - `frontend/src/auth/Settings::DefaultModelPicker`, matched on named by the model while reading the business documents

### Rule 29

OAuth accounts are linked by verified email; a GitHub callback without an email must not guess an identity.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-012-social-and-magic-link-auth.md`: "**Account linking is by verified email, always** (`associate_by_email=True` on every OAuth router, `backend/app/core/oauth.py`)."
  - `repository/docs/adr/ADR-012-social-and-magic-link-auth.md`: "GitHub is the one caveat: a user's GitHub email can be private/unverified; when `get_id_email` returns no email, the callback redirects with `oauth_error=no_email` rather than guessing."
- **Components:**
  - `backend/app/core/oauth::build_oauth_router.callback`, matched on name "associate_by_email" in the code of backend/app/core/oauth.py; name "callback" in build_oauth_router.callback; name "oauth" in build_oauth_router.callback; +2 more
  - `backend/tests/test_auth_oauth::test_callback_links_to_existing_user_by_verified_email`, matched on name "associate_by_email" in the code of backend/tests/test_auth_oauth.py; name "callback" in test_callback_links_to_existing_user_by_verified_email; name "verifi" in test_callback_links_to_existing_user_by_verified_email; +7 more
  - `backend/tests/test_auth_oauth::test_callback_no_verified_email_redirects_with_error`, matched on name "redirect" in test_callback_no_verified_email_redirects_with_error; name "callback" in test_callback_no_verified_email_redirects_with_error; name "verifi" in test_callback_no_verified_email_redirects_with_error; +9 more

### Rule 30

Magic link can create an account, but the feature is disabled by default and must be deliberately enabled.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-012-social-and-magic-link-auth.md`: "**Magic link can create an account, not just log into an existing one.** Clicking the link is itself proof of email ownership, so there is no separate "verify, then set a password" round-trip."
  - `repository/docs/adr/ADR-012-social-and-magic-link-auth.md`: "**Magic link has its own explicit off switch** (`magic_link_enabled` / `MAGIC_LINK_ENABLED`, default `False`)."
  - `repository/docs/adr/ADR-012-social-and-magic-link-auth.md`: "**Do not flip `MAGIC_LINK_ENABLED` to `True` by default, and do not remove the flag "since OAuth is already gated anyway."** They're gated for different reasons — OAuth by a real credential dependency, magic link by nothing at all — so magic link is the one path that goes live the instant its flag flips."
  - `repository/docs/adr/ADR-012-social-and-magic-link-auth.md`: "Turn it on deliberately, when the whole social-login surface is ready to launch together, not as a side effect of an unrelated change."
- **Components:** _no linked components_

### Rule 31

AI output should be grounded, honestly labelled, and traceable to its source.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "**Grounding + verbatim citation** answer §B.4's "validate its outputs effectively" — retrieval-anchored, honestly-labelled output (see ADR-006, and the keyless extractive fallback in ADR-001) means a claim traces to a source rather than being trusted on faith."
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "**Do not weaken grounding/labelling to look slicker.** The honest-labelling and source-tracing are precisely what discharge the standard of care — they are the product, not friction to sand off."
- **Components:**
  - `backend/app/modules/assistant/pipeline::_keyless_retrieval_answer`, matched on name "answ" in _keyless_retrieval_answer; name "keyles" in _keyless_retrieval_answer; name "retrieval" in _keyless_retrieval_answer; +1 more
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

### Rule 32

Do not present the UKJT Legal Statement as binding law or overstate its authority.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "It is not binding law, but it is the most authoritative account that exists of how English private law applies to AI harm, and judges will lean on it."
  - `repository/docs/adr/ADR-013-supervised-ai-standard-of-care.md`: "**Do not overclaim the authority.** It is a Legal Statement, not binding law; Vos is the most senior *civil* judge (not the Lord Chief Justice); and he chairs the UKJT that produced it."
- **Components:**
  - `backend/tests/test_export_working_pack::test_export_pack_does_not_overclaim`, matched on name "overclaim" in test_export_pack_does_not_overclaim

### Rule 33

Matter-scoped routes check that the user owns the matter.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**The matter as the unit of isolation.** Every matter-scoped route checks ownership (`Matter.created_by_id == user.id`)."
- **Components:** _no linked components_

### Rule 34

A matter in C_paused cannot run capabilities or make cloud model calls.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "`C_paused` | Matter paused | **no capability runs; no cloud model call**"
  - `repository/docs/ARCHITECTURE.md`: "`C_paused` is enforced twice: the **model gateway** (`backend/app/core/model_gateway.py`, raising `PrivilegePaused`) and the **posture gate** (`backend/app/core/posture_gate.py`), so even non-model capabilities cannot run."
  - `repository/docs/ARCHITECTURE.md`: "`C_paused` is a hard stop regardless of the flag."
- **Components:**
  - `backend/tests/test_posture_gate::test_dormant_c_paused_still_hard_stops`, matched on name "hard" in test_dormant_c_paused_still_hard_stops; name "stop" in test_dormant_c_paused_still_hard_stops; name "paus" in test_dormant_c_paused_still_hard_stops; +4 more
  - `backend/tests/test_smoke_evals::TestPostureRouting.test_c_paused_raises_privilege_paused`, matched on name "privilege" in TestPostureRouting.test_c_paused_raises_privilege_paused; name "paus" in TestPostureRouting.test_c_paused_raises_privilege_paused; name "posture" in TestPostureRouting.test_c_paused_raises_privilege_paused; +1 more

### Rule 35

For B_mixed matters, the qualified-solicitor requirement applies only when firm-role gates are enabled; with the default configuration, any authenticated owner satisfies a non-paused posture.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "`B_mixed` | Privileged content present (default) | requires `qualified_solicitor` *when firm-role gates are on*"
  - `repository/docs/ARCHITECTURE.md`: "**Important caveat — firm-role gates are dormant by default.** The `qualified_solicitor` requirement on `B_mixed` only bites when `LEGALISE_FIRM_ROLE_GATES_ENABLED` is true."
  - `repository/docs/ARCHITECTURE.md`: "It defaults to **false** (`backend/app/core/config.py:77`), so with the default configuration any authenticated owner satisfies a non-paused posture."
- **Components:**
  - `backend/app/core/config::Settings`, matched on path "backend/app/core/config.py" in backend/app/core/config.py
  - `backend/tests/test_posture_gate::test_dormant_b_mixed_allows_plain_solicitor`, matched on name "solicitor" in test_dormant_b_mixed_allows_plain_solicitor; name "mixed" in test_dormant_b_mixed_allows_plain_solicitor; name "dormant" in test_dormant_b_mixed_allows_plain_solicitor; +5 more
  - `backend/tests/test_posture_gate::test_review_allows_qualified_solicitor_on_b_mixed`, matched on name "qualifi" in test_review_allows_qualified_solicitor_on_b_mixed; name "solicitor" in test_review_allows_qualified_solicitor_on_b_mixed; name "mixed" in test_review_allows_qualified_solicitor_on_b_mixed; +3 more

### Rule 36

A user recording a signed, signed_with_observations, or rejected decision must provide reasoning for the two non-clean decisions.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "A user records `signed`, `signed_with_observations`, or `rejected`; the two non-clean decisions require reasoning."
- **Components:**
  - `backend/tests/test_signoff_api::test_reasoning_required_for_observations_and_rejection`, matched on name "observation" in test_reasoning_required_for_observations_and_rejection; name "reason" in test_reasoning_required_for_observations_and_rejection

### Rule 37

By default, an author may sign their own output. Deployments can require a different signer; even then, the author may reject their own work.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**Author ≠ signer.** By default any user may sign, including the author — the design target is the sole-practitioner loop."
  - `repository/docs/ARCHITECTURE.md`: "Deployments needing four-eyes set `SIGNOFF_AUTHOR_MUST_DIFFER`, which blocks an author from *signing* their own work (`AuthorCannotSign`, 403) while always permitting them to *reject* it."
- **Components:**
  - `backend/tests/test_signoff_api::test_author_must_differ_defaults_off`, matched on name "author" in test_author_must_differ_defaults_off; name "diff" in test_author_must_differ_defaults_off; name "default" in test_author_must_differ_defaults_off; +1 more
  - `backend/tests/test_signoff_api::test_author_must_differ_blocks_self_sign`, matched on name "author" in test_author_must_differ_blocks_self_sign; name "diff" in test_author_must_differ_blocks_self_sign; name "block" in test_author_must_differ_blocks_self_sign; +1 more
  - `backend/tests/test_signoff_api::test_author_must_differ_still_allows_self_rejection`, matched on name "author" in test_author_must_differ_still_allows_self_rejection; name "diff" in test_author_must_differ_still_allows_self_rejection; path "signoff" in backend/tests/test_signoff_api

### Rule 38

When a module manifest update expands permissions, the permissions require a new trust ceremony.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "Grants are created per capability when a module is enabled (`backend/app/core/grants_lifecycle.py`); a manifest update that *expands* permissions forces a re-ceremony."
- **Components:** _no linked components_

### Rule 39

Imported skills are generated as drafts and go through the trust ceremony before installation.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "Skills import as **drafts** from two live sources: the Lawve catalogue (`backend/app/core/lawve_import.py`, list + draft only) and GitHub repos at a pinned ref (`backend/app/core/github_import.py`, parses `SKILL.md` frontmatter into a manifest-v2 draft), then go through the trust ceremony."
- **Components:**
  - `backend/app/api/lawve_import::backend/app/api/lawve_import.py`, matched on name "github_import" in the code of backend/app/api/lawve_import.py

### Rule 40

The first open of a sign surface writes an idempotent `output.review.opened` row. Latency is derived at read time, and an implausibly fast sign-off is flagged as `implausible_speed`; this is recorded, not blocked.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**Supervision legibility (M13).** The first open of a sign surface writes an idempotent `output.review.opened` row; latency is derived at read time (open → decision) and an implausibly fast sign-off is flagged `implausible_speed` on the payload."
  - `repository/docs/ARCHITECTURE.md`: "This is **recorded, not blocked**."
- **Components:**
  - `backend/tests/test_supervision_legibility::test_fast_sign_after_open_is_flagged_implausible`, matched on name "flagg" in test_fast_sign_after_open_is_flagged_implausible; name "implausible" in test_fast_sign_after_open_is_flagged_implausible; name "fast" in test_fast_sign_after_open_is_flagged_implausible; +2 more
  - `backend/tests/test_supervision_legibility::test_listing_derives_latency_from_the_two_audit_rows`, matched on name "deriv" in test_listing_derives_latency_from_the_two_audit_rows; name "latency" in test_listing_derives_latency_from_the_two_audit_rows; path "legibility" in backend/tests/test_supervision_legibility; +1 more
  - `backend/app/core/signoff::implausible_speed_threshold_seconds`, matched on name "speed" in implausible_speed_threshold_seconds; name "implausible" in implausible_speed_threshold_seconds; description "review" in its description
  - `backend/tests/test_supervision_legibility::test_review_open_idempotent_first_open_wins`, matched on name "idempotent" in test_review_open_idempotent_first_open_wins; name "first" in test_review_open_idempotent_first_open_wins; name "review" in test_review_open_idempotent_first_open_wins; +2 more

### Rule 41

Supported providers are Anthropic, OpenAI, OpenRouter, Ollama, and the deterministic `stub-echo` provider.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**Providers:** Anthropic, OpenAI, and OpenRouter (keyed), Ollama (local, keyless), plus a deterministic `stub-echo` provider for smoke tests and the demo."
- **Components:** _no linked components_

### Rule 42

OpenRouter is BYO-key only and every request pins `provider.data_collection` to `deny`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "OpenRouter (ADR-011) is BYO-key only, takes slash-form model ids ("anthropic/claude-sonnet-5"), and pins `provider.data_collection = "deny"` on every request."
- **Components:**
  - `backend/app/providers/openrouter_provider::backend/app/providers/openrouter_provider.py`, matched on name "data_collection" in the code of backend/app/providers/openrouter_provider.py
  - `backend/tests/test_openrouter_provider::TestOpenRouterProvider.test_every_request_carries_data_collection_deny`, matched on name "data_collection" in the code of backend/tests/test_openrouter_provider.py; name "collection" in TestOpenRouterProvider.test_every_request_carries_data_collection_deny; name "deny" in TestOpenRouterProvider.test_every_request_carries_data_collection_deny; +3 more
  - `backend/tests/test_openrouter_provider::TestProviderForModelRouting.test_slash_ids_route_to_openrouter`, matched on name "slash" in TestProviderForModelRouting.test_slash_ids_route_to_openrouter; name "ids" in TestProviderForModelRouting.test_slash_ids_route_to_openrouter; name "rout" in TestProviderForModelRouting.test_slash_ids_route_to_openrouter
  - `backend/tests/test_openrouter_provider::TestGatewayOpenRouter.test_slash_model_served_via_openrouter_and_audited`, matched on name "slash" in TestGatewayOpenRouter.test_slash_model_served_via_openrouter_and_audited; name "rout" in TestGatewayOpenRouter.test_slash_model_served_via_openrouter_and_audited; description "form" in its description

### Rule 43

In production, a missing user key raises `ProviderKeyMissing`; server-key fallback is limited to development when explicitly enabled.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "A server fallback key is used **only** in a dev environment *and* when `LEGALISE_ALLOW_SERVER_KEY_FALLBACK` is true (default false, `backend/app/core/config.py:64`)."
  - `repository/docs/ARCHITECTURE.md`: "In production a missing user key raises `ProviderKeyMissing` and emits `…model.key_missing`."
- **Components:**
  - `backend/app/core/config::Settings`, matched on path "backend/app/core/config.py" in backend/app/core/config.py
  - `backend/app/core/user_keys::ProviderKeyMissing`, matched on name "ProviderKeyMissing" in backend/app/core/user_keys.py
  - `backend/tests/test_gateway_fallback::test_production_refuses_fallback_even_with_flag_true`, matched on name "production" in test_production_refuses_fallback_even_with_flag_true; name "true" in test_production_refuses_fallback_even_with_flag_true; name "fallback" in test_production_refuses_fallback_even_with_flag_true
  - `backend/tests/test_gateway_fallback::test_dev_honours_fallback_when_flag_true`, matched on name "dev" in test_dev_honours_fallback_when_flag_true; name "true" in test_dev_honours_fallback_when_flag_true; name "fallback" in test_dev_honours_fallback_when_flag_true
  - `backend/tests/test_gateway_fallback::test_dev_refuses_when_flag_false`, matched on name "false" in test_dev_refuses_when_flag_false; name "dev" in test_dev_refuses_when_flag_false; path "fallback" in backend/tests/test_gateway_fallback

### Rule 44

When posture is `C_paused`, model calls are blocked. On `B_mixed`, if local Ollama is registered and a frontier model was requested, the gateway prefers the local model.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**Posture-aware routing.** `C_paused` blocks every call (`PrivilegePaused`)."
  - `repository/docs/ARCHITECTURE.md`: "On `B_mixed`, if a local Ollama provider is registered and a frontier model was requested, the gateway prefers the local model."
- **Components:**
  - `backend/app/core/model_gateway::PrivilegePaused`, matched on name "PrivilegePaused" in backend/app/core/model_gateway.py; name "privilege" in PrivilegePaused; name "paus" in PrivilegePaused; +1 more
  - `backend/tests/test_smoke_evals::TestPostureRouting.test_b_mixed_prefers_local_for_frontier_models`, matched on name "fronti" in TestPostureRouting.test_b_mixed_prefers_local_for_frontier_models; name "pref" in TestPostureRouting.test_b_mixed_prefers_local_for_frontier_models; name "mixed" in TestPostureRouting.test_b_mixed_prefers_local_for_frontier_models; +3 more
  - `backend/tests/test_openrouter_provider::TestGatewayOpenRouter.test_b_mixed_prefers_local_for_openrouter_models`, matched on name "pref" in TestGatewayOpenRouter.test_b_mixed_prefers_local_for_openrouter_models; name "mixed" in TestGatewayOpenRouter.test_b_mixed_prefers_local_for_openrouter_models; name "local" in TestGatewayOpenRouter.test_b_mixed_prefers_local_for_openrouter_models; +5 more
  - `backend/tests/test_smoke_evals::TestPostureRouting.test_c_paused_raises_privilege_paused`, matched on name "privilege" in TestPostureRouting.test_c_paused_raises_privilege_paused; name "paus" in TestPostureRouting.test_c_paused_raises_privilege_paused; name "posture" in TestPostureRouting.test_c_paused_raises_privilege_paused; +1 more

### Rule 45

Successful model calls emit a `model.call` audit record, cost rows are recorded as `model.invoked`, and failures emit `model.call.error`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "**Audit.** A success emits `model.call` (prompt/response hashes, tokens, latency, posture, provider — `model_gateway.py:~496`); cost rows (`model.invoked`) come from `backend/app/core/audit_cost.py`; failures emit `model.call.error` via `audit_failure`."
- **Components:**
  - `backend/app/core/audit_cost::audit_emit_model_invoked`, matched on path "backend/app/core/audit_cost.py" in backend/app/core/audit_cost.py; name "invok" in audit_emit_model_invoked; name "emit" in audit_emit_model_invoked; +2 more
  - `backend/app/core/api::audit_failure`, matched on name "audit_failure" in backend/app/core/api.py

### Rule 46

The matter default is the recommended Anthropic model, and the model can be overridden per matter.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ARCHITECTURE.md`: "The matter default is the recommended Anthropic model (currently `claude-sonnet-5`, the reference model, in `config.py` / `matter.py`) — per-matter, overridable, refreshed as model ids advance."
- **Components:**
  - `backend/app/models/matter::Matter`, matched on path "matter.py" in backend/app/models/matter.py
  - `backend/alembic/versions/0041_matter_default_model_sonnet::backend/alembic/versions/0041_matter_default_model_sonnet.py`, matched on name "sonnet" in backend/alembic/versions/0041_matter_default_model_sonnet.py; name "default" in backend/alembic/versions/0041_matter_default_model_sonnet.py; module "config" in module backend/alembic
  - `frontend/src/auth/Settings::DefaultModelPicker`, matched on named by the model while reading the business documents

### Rule 47

Imported skills arrive as drafts, not installed skills. Enabling a draft runs an inspection covering its manifest, signature, publisher, permissions, data movement, gates, trust, and grant.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/BUILDING_SKILLS.md`: "It arrives as a draft, never installed."
  - `repository/docs/BUILDING_SKILLS.md`: "Enabling the draft runs the inspection: manifest, signature, publisher, permissions, data movement, gates, then trust and grant."
- **Components:**
  - `backend/app/core/trust_ceremony::_aggregate_data_movement`, matched on name "movement" in _aggregate_data_movement; name "data" in _aggregate_data_movement; path "trust" in backend/app/core/trust_ceremony; +2 more
  - `backend/app/core/registry/shim::_conservative_data_movement`, matched on name "movement" in _conservative_data_movement; name "data" in _conservative_data_movement; description "manifest" in its description

### Rule 48

Unsigned community skills follow the full seven-step trust path.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/BUILDING_SKILLS.md`: "Unsigned community skills take the full 7-step path by design."
- **Components:**
  - `backend/tests/test_trust_ceremony::test_unverified_path_walks_seven_states`, matched on name "seven" in test_unverified_path_walks_seven_states; name "path" in test_unverified_path_walks_seven_states; path "trust" in backend/tests/test_trust_ceremony

### Rule 49

Every legal assertion must cite authority: statutes by short title and section, rules by CPR Part, and cases by neutral citation.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/BUILDING_SKILLS.md`: "Statutes by short title and section (Limitation Act 1980, s 11), rules by CPR Part, cases by neutral citation."
  - `repository/docs/CATALOGUE.md`: "Every legal assertion cites authority: statutes by short title and section, rules by CPR Part, cases by neutral citation."
- **Components:** _no linked components_

### Rule 50

A skill’s frontmatter must declare what it reads and writes, and it must not ask users to run scripts.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/CATALOGUE.md`: "The skill declares what it reads and writes in its frontmatter; it does not ask users to run scripts."
- **Components:** _no linked components_

### Rule 51

Citations must be verified manually by the author, including citations drafted with AI assistance; AI-fabricated authority can result in a catalogue listing being pulled.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/CATALOGUE.md`: "Citations verified manually by the author, including any drafted with AI assistance."
  - `repository/docs/CATALOGUE.md`: "AI-fabricated authority gets a listing pulled."
- **Components:** _no linked components_

### Rule 52

A catalogue listing is not an endorsement, and every skill output is a draft for solicitor review.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/CATALOGUE.md`: "**A listing is not an endorsement.** Every import runs the full inspection ceremony regardless of what this file says, and every output is a draft for solicitor review."
- **Components:** _no linked components_

### Rule 53

Adding a skill establishes workspace-level trust; it does not make that skill runnable in every matter. The skill must be enabled for the matter to receive permission to read its documents and write outputs there.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/EVALUATING.md`: "Adding a skill is workspace-level trust."
  - `repository/docs/EVALUATING.md`: "It does **not** make the skill runnable in every matter."
  - `repository/docs/EVALUATING.md`: "Enable the added skill for this matter."
  - `repository/docs/EVALUATING.md`: "Matter-level enablement is where the skill receives permission to read documents and write outputs for this matter."
- **Components:**
  - `frontend/src/matter/skillRunnerModel::runnableMatterSkills`, matched on name "runnable" in runnableMatterSkills; module "enablement" in module frontend/src; module "trust" in module frontend/src; +8 more

### Rule 54

Real provider-backed runs require the user to add their own model key.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/EVALUATING.md`: "The demo may use the keyless `stub-echo` provider where configured."
  - `repository/docs/EVALUATING.md`: "Real provider-backed runs require the user to add their own model key."
- **Components:**
  - `frontend/src/auth/Settings::SettingsKeys`, matched on named by the model while reading the business documents

### Rule 55

A signature records professional ownership of the output; it is not a claim that Legalise certifies the legal position.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/EVALUATING.md`: "Choose `signed`, `signed_with_observations`, or `rejected`."
  - `repository/docs/EVALUATING.md`: "The signature records professional ownership of the output and pins the signed payload by hash."
  - `repository/docs/EVALUATING.md`: "It is not a claim that Legalise certifies the legal position."
- **Components:** _no linked components_

### Rule 56

The assistant makes one model call, with at most one tool round-trip; only the first tool call is honoured.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/LIMITATIONS.md`: "The assistant is one model call with at most one tool round-trip — it assembles context, calls the model once, and if the model asks for a tool it runs that single tool then calls the model once more for the final reply (see `backend/app/modules/assistant/pipeline.py`, `run_assistant_turn`)."
  - `repository/docs/LIMITATIONS.md`: "Only the first tool call is honoured."
- **Components:**
  - `backend/app/modules/assistant/pipeline::run_assistant_turn`, matched on name "run_assistant_turn" in backend/app/modules/assistant/pipeline.py
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

### Rule 57

Users provide their own Anthropic or OpenAI key; privileged content is not sent through a key controlled by the operator.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/LIMITATIONS.md`: "By design there is no server-paid model key in production."
  - `repository/docs/LIMITATIONS.md`: "Users bring their own Anthropic or OpenAI key, stored AES-256-GCM encrypted at rest (`app/core/encryption.py`)."
  - `repository/docs/LIMITATIONS.md`: "Privileged content is never sent through a key the operator controls."
- **Components:** _no linked components_

### Rule 58

A deployment is one workspace. The admin flag is the only privileged role, and matters are owner-scoped.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/LIMITATIONS.md`: "One deployment is one workspace; the admin flag is the only privileged role; matters are owner-scoped (`backend/app/models/matter.py`, `app/core/matter_access.py`)."
- **Components:**
  - `backend/app/models/matter::Matter`, matched on path "backend/app/models/matter.py" in backend/app/models/matter.py
  - `backend/app/core/matter_access::resolve_owned_open_matter`, matched on path "app/core/matter_access.py" in backend/app/core/matter_access.py

### Rule 59

When a matter reaches its configured cumulative token budget, a new turn is refused; a budget value of 0 disables the limit.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/LIMITATIONS.md`: "A per-matter cumulative token budget (`LEGALISE_MATTER_TOKEN_BUDGET`, 0 = off) refuses a new turn once the matter's recorded usage reaches the ceiling — a real spend guard on real recorded usage."
- **Components:**
  - `backend/app/core/config::Settings`, matched on name "LEGALISE_MATTER_TOKEN_BUDGET" in the code of backend/app/core/config.py
  - `backend/app/modules/assistant/pipeline::run_assistant_turn`, matched on name "LEGALISE_MATTER_TOKEN_BUDGET" in the code of backend/app/modules/assistant/pipeline.py

### Rule 60

The retention sweep is off by default; a deployment must opt in to run it.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/LIMITATIONS.md`: "Enforcement runs as a daily worker sweep that purges lapsed matters via the audited tombstone, but it is **off by default** (`LEGALISE_RETENTION_SWEEP_ENABLED`) because it deletes data — a deployment opts in, with a per-run blast-radius cap, after previewing with the dry-run CLI (`python -m app.tools.retention_sweep`)."
- **Components:**
  - `backend/app/core/config::Settings`, matched on name "LEGALISE_RETENTION_SWEEP_ENABLED" in the code of backend/app/core/config.py
  - `backend/app/worker::scheduled_retention_sweep`, matched on name "LEGALISE_RETENTION_SWEEP_ENABLED" in the code of backend/app/worker.py; name "retention" in scheduled_retention_sweep; name "sweep" in scheduled_retention_sweep; +4 more

### Rule 61

Planned: until a document is indexed, the agent must say it is not searchable yet.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/RETRIEVAL_DESIGN.md`: "Until a document is `indexed`, the agent must say it isn't searchable yet."
- **Components:**
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

### Rule 62

Legalise does not provide model access.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ROADMAP.md`: "Legalise does not provide model access."
- **Components:** _no linked components_

### Rule 63

Original-file retrieval is owner-only and creates a document.original.accessed audit row.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ROADMAP.md`: "**Files** as first-class records: ingress, extraction, versions, optional anonymisation (Presidio + deterministic token map + detokenise), owner-only original-file retrieval with a `document.original.accessed` audit row."
- **Components:**
  - `backend/tests/test_original_file_retrieval::test_owner_opens_original_inline_and_audits`, matched on name "original" in test_owner_opens_original_inline_and_audits; name "owner" in test_owner_opens_original_inline_and_audits; path "retrieval" in backend/tests/test_original_file_retrieval; +1 more

### Rule 64

A denied privileged attempt returns 403 and emits a *.blocked audit row.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ROADMAP.md`: "**Permission runtime.** Manifests declare what a skill needs; the runtime checks at every privileged boundary."
  - `repository/docs/ROADMAP.md`: "Denied attempts emit a 403 + `*.blocked` audit row."
- **Components:**
  - `backend/tests/test_phase1_runtime::test_check_or_block_denied_writes_dual_audit_and_raises`, matched on name "deni" in test_check_or_block_denied_writes_dual_audit_and_raises; name "check" in test_check_or_block_denied_writes_dual_audit_and_raises; name "block" in test_check_or_block_denied_writes_dual_audit_and_raises; +1 more

### Rule 65

Skills arrive only by import at a pinned SHA.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ROADMAP.md`: "Skills arrive only by import at a pinned SHA."
- **Components:**
  - `backend/tests/test_github_import::test_root_skill_md_pinned_and_licensed`, matched on name "pinn" in test_root_skill_md_pinned_and_licensed; path "import" in backend/tests/test_github_import

### Rule 66

A manifest without a registered key cannot receive the verified grade.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ROADMAP.md`: "**Signed manifests.** ed25519 with two grades: `verified` (cryptographic check against a registered key) and `structure_verified` (shape-only)."
  - `repository/docs/ROADMAP.md`: "No registered key means no `verified`."
- **Components:**
  - `backend/tests/test_signing_ed25519::test_no_registered_key_falls_back_to_structural`, matched on name "register" in test_no_registered_key_falls_back_to_structural; name "key" in test_no_registered_key_falls_back_to_structural; path "ed25519" in backend/tests/test_signing_ed25519; +1 more

### Rule 67

Every conversation belongs to one matter, one posture, and one audit log.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ROADMAP.md`: "Chat never floats outside the matter file: every conversation belongs to one matter, one posture, one audit log."
- **Components:** _no linked components_

### Rule 68

When SIGNOFF_AUTHOR_MUST_DIFFER is enabled, the author and signer must differ; it is off by default so a sole practitioner can sign their own work.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/ROADMAP.md`: "**Author/signer separation.** `SIGNOFF_AUTHOR_MUST_DIFFER` (off by default so a sole practitioner can sign their own work)."
- **Not in the sources:** The quotes do not explicitly say that enabling the setting requires the author and signer to differ.
- **Components:**
  - `backend/tests/test_signoff_api::test_author_must_differ_defaults_off`, matched on name "author" in test_author_must_differ_defaults_off; name "diff" in test_author_must_differ_defaults_off; name "default" in test_author_must_differ_defaults_off; +1 more
  - `backend/tests/test_signoff_api::test_author_must_differ_allows_non_author_signer`, matched on name "author" in test_author_must_differ_allows_non_author_signer; name "diff" in test_author_must_differ_allows_non_author_signer; path "signoff" in backend/tests/test_signoff_api
  - `backend/tests/test_signoff_api::test_author_must_differ_blocks_self_sign`, matched on name "author" in test_author_must_differ_blocks_self_sign; name "diff" in test_author_must_differ_blocks_self_sign; path "signoff" in backend/tests/test_signoff_api
  - `backend/tests/test_signoff_api::test_author_must_differ_still_allows_self_rejection`, matched on name "author" in test_author_must_differ_still_allows_self_rejection; name "diff" in test_author_must_differ_still_allows_self_rejection; path "signoff" in backend/tests/test_signoff_api

### Rule 69

A matter-scoped route resolves a matter by both its slug and the owning user's identity; cross-user, archived, and missing matters return 404 rather than 403.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/THREAT_MODEL.md`: "Cross-user, archived, and missing all return **404, not 403**, so another user's slug never leaks (same file)."
- **Not in the sources:** The quotes do not say the route resolves a matter using both its slug and the owning user's identity.
- **Components:** _no linked components_

### Rule 70

A model call or tool invocation by a plugin-skill pair requires a matching grant; without one, the request is denied and an audit row is written.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/THREAT_MODEL.md`: "Runtime enforcement: a model call or tool invocation by a `(plugin, skill)` pair needs the matching grant; a missing one raises `CapabilityDenied` and writes a denial audit row — `capabilities.py`, `model_gateway.py`."
- **Components:**
  - `backend/tests/test_phase1_runtime::test_check_or_block_denied_writes_dual_audit_and_raises`, matched on name "deni" in test_check_or_block_denied_writes_dual_audit_and_raises; name "writ" in test_check_or_block_denied_writes_dual_audit_and_raises; name "rais" in test_check_or_block_denied_writes_dual_audit_and_raises; +2 more
  - `backend/tests/test_mcp_host::test_invoke_tool_capability_denied_raises`, matched on name "deni" in test_invoke_tool_capability_denied_raises; name "rais" in test_invoke_tool_capability_denied_raises; name "tool" in test_invoke_tool_capability_denied_raises; +2 more
  - `backend/tests/test_prompt_runtime::test_prompt_invocation_requires_read_grant`, matched on name "requir" in test_prompt_invocation_requires_read_grant; name "invocation" in test_prompt_invocation_requires_read_grant; name "grant" in test_prompt_invocation_requires_read_grant; +2 more
  - `backend/tests/test_prompt_runtime::test_prompt_invocation_requires_write_grant`, matched on name "requir" in test_prompt_invocation_requires_write_grant; name "invocation" in test_prompt_invocation_requires_write_grant; name "grant" in test_prompt_invocation_requires_write_grant; +2 more

### Rule 71

For keyed providers, a missing provider key fails closed with ProviderKeyMissing; the development-only fallback is barred.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/THREAT_MODEL.md`: "Fail-closed when no key is present and the dev-only fallback is barred: raises `ProviderKeyMissing` and writes a key-missing audit row — `model_gateway.py`."
- **Components:**
  - `backend/tests/test_openrouter_provider::TestGatewayOpenRouter.test_no_user_key_raises_provider_key_missing`, matched on name "miss" in TestGatewayOpenRouter.test_no_user_key_raises_provider_key_missing; name "rais" in TestGatewayOpenRouter.test_no_user_key_raises_provider_key_missing; name "gateway" in TestGatewayOpenRouter.test_no_user_key_raises_provider_key_missing; +1 more
  - `backend/tests/test_provider_audit_completeness::test_key_missing_writes_audit_row`, matched on name "writ" in test_key_missing_writes_audit_row; name "miss" in test_key_missing_writes_audit_row; name "key" in test_key_missing_writes_audit_row; +2 more

### Rule 72

A permitted provider call exposes its cleartext content to that provider. If that is unacceptable for a matter, use local Ollama with B_mixed or pause the matter with C_paused.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/THREAT_MODEL.md`: "If a matter cannot tolerate that, use local-Ollama (`B_mixed`) or pause it (`C_paused`)."
- **Not in the sources:** The quotes do not say that a permitted provider call exposes cleartext content to the provider.
- **Components:**
  - `frontend/src/auth/Settings::DefaultModelPicker`, matched on named by the model while reading the business documents
  - `frontend/src/auth/Settings::ProviderStatus`, matched on named by the model while reading the business documents

### Rule 73

Pseudonymisation is opt-in and best-effort, not a guarantee; if the optional Presidio dependency is absent, pseudonymisation does not occur and the engine raises a clean 503.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/THREAT_MODEL.md`: "Opt-in, best-effort, not a guarantee."
  - `repository/docs/THREAT_MODEL.md`: "Pseudonymisation recall is imperfect and Presidio is an optional install; absent it, no pseudonymisation occurs (the engine raises a clean 503)."
- **Components:**
  - `backend/tests/test_anonymisation_optional::test_analyse_raises_clean_runtime_error_naming_the_extra`, matched on name "clean" in test_analyse_raises_clean_runtime_error_naming_the_extra; name "rais" in test_analyse_raises_clean_runtime_error_naming_the_extra; path "optional" in backend/tests/test_anonymisation_optional
  - `backend/app/modules/anonymisation/presidio_engine::backend/app/modules/anonymisation/presidio_engine.py`, matched on name "presidio" in backend/app/modules/anonymisation/presidio_engine.py; name "engine" in backend/app/modules/anonymisation/presidio_engine.py
  - `backend/app/modules/anonymisation/pipeline::_run_claude.user_prompt`, matched on named by the model while reading the business documents
  - `backend/app/modules/anonymisation/prompts::CLAUDE_ANON_SYSTEM_PROMPT`, matched on named by the model while reading the business documents

### Rule 74

One deployment is one workspace; do not run multiple untrusting organisations on a single deployment.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/THREAT_MODEL.md`: "**Multi-tenant isolation between organisations.** One deployment is one workspace; there is no cross-tenant layer."
  - `repository/docs/THREAT_MODEL.md`: "Do not run multiple untrusting organisations on one deployment."
- **Components:** _no linked components_

### Rule 75

A manifest is `verified` only when its ed25519 signature cryptographically checks against the publisher’s registered public key. `structure_verified` checks structure and publisher metadata but performs no cryptography; a well-formed forgery could pass. In the evaluation release, no publisher key is registered, so imported skills resolve to `structure_verified`.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "`verified` means an ed25519 signature cryptographically checks out against the publisher's registered public key."
  - `repository/docs/TRUST.md`: "`structure_verified` means shape-only: signature present and plausible, publisher in the registry, `signed_by` matches — but no cryptography was performed and a well-formed forgery would pass."
  - `repository/docs/TRUST.md`: "As of the evaluation release no publisher key is registered (`backend/app/core/publishers.py`), so every imported skill resolves to `structure_verified` today; `verified` is reachable only once a publisher registers a public key."
- **Components:**
  - `backend/tests/test_signing_ed25519::test_no_registered_key_falls_back_to_structural`, matched on name "register" in test_no_registered_key_falls_back_to_structural; name "key" in test_no_registered_key_falls_back_to_structural; path "ed25519" in backend/tests/test_signing_ed25519; +1 more
  - `backend/tests/test_signing_ed25519::test_signature_from_wrong_key_returns_invalid`, matched on name "signature" in test_signature_from_wrong_key_returns_invalid; name "key" in test_signature_from_wrong_key_returns_invalid; path "ed25519" in backend/tests/test_signing_ed25519; +1 more

### Rule 76

Authentication uses cookie sessions, email verification, and one-time-token password resets; sessions are backed by server-side access tokens.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "The release ships **fastapi-users** with cookie sessions (HttpOnly, Secure, SameSite=Lax), email verification via Resend, and password reset via one-time token."
  - `repository/docs/TRUST.md`: "Sessions are backed by a server-side `access_token` table — revocation is real, not just client-side."
- **Components:**
  - `frontend/src/lib/api/auth::resetPassword`, matched on name "reset" in resetPassword; name "password" in resetPassword; module "resend" in module frontend/src; +10 more
  - `backend/tests/test_auth_login::test_access_token_user_id_targets_users_table`, matched on name "table" in test_access_token_user_id_targets_users_table; name "acces" in test_access_token_user_id_targets_users_table; name "token" in test_access_token_user_id_targets_users_table
  - `backend/app/core/email::send_password_reset`, matched on name "reset" in send_password_reset; name "password" in send_password_reset; path "email" in backend/app/core/email

### Rule 77

Unauthenticated authentication requests are limited per IP to 5 registrations and 10 verification-email or password-reset requests per hour. Throttled requests return 429, and the first rejection in a window writes an `auth.rate_limited` audit row.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "**Abuse throttling.** The unauthenticated auth surface is per-IP rate limited: 5 registrations and 10 verification-email / password-reset requests per IP per hour, via a sliding window recomputed from Postgres (no Redis counter, so the limit holds across instances)."
  - `repository/docs/TRUST.md`: "Throttled requests return 429; the first rejection in a window writes an `auth.rate_limited` audit row."
- **Components:**
  - `backend/tests/test_auth_rate_limit::test_register_window_slides_without_sleeping`, matched on name "slid" in test_register_window_slides_without_sleeping; name "window" in test_register_window_slides_without_sleeping; path "rate" in backend/tests/test_auth_rate_limit; +2 more
  - `backend/tests/test_auth_rate_limit::test_forgot_password_throttles_but_reset_password_does_not`, matched on name "throttl" in test_forgot_password_throttles_but_reset_password_does_not; name "reset" in test_forgot_password_throttles_but_reset_password_does_not; name "password" in test_forgot_password_throttles_but_reset_password_does_not; +3 more
  - `backend/tests/test_auth_rate_limit::test_request_verify_token_throttles`, matched on name "throttl" in test_request_verify_token_throttles; name "request" in test_request_verify_token_throttles; path "rate" in backend/tests/test_auth_rate_limit; +2 more

### Rule 78

Users add their own Anthropic or OpenAI provider key under Settings; the gateway reads it for calls on their matters. Keys are AES-256-GCM encrypted, decrypted at call time, and never logged.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "**BYO provider keys.** Each user adds their Anthropic or OpenAI key under Settings → API keys; the gateway reads it for every call on their matters."
  - `repository/docs/TRUST.md`: "Keys are stored AES-256-GCM-encrypted under a master key from env var (`LEGALISE_KEY_ENCRYPTION_SECRET`, 32-byte hex), decrypted only at call time and never logged."
- **Components:**
  - `backend/app/core/encryption::backend/app/core/encryption.py`, matched on name "LEGALISE_KEY_ENCRYPTION_SECRET" in the code of backend/app/core/encryption.py
  - `frontend/src/auth/Settings::SettingsKeys`, matched on named by the model while reading the business documents

### Rule 79

Matter slugs are unique per user. Cross-user reads return 404 rather than 403.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "**Slug tenancy.** Matter slugs are unique per user, not globally."
  - `repository/docs/TRUST.md`: "Cross-user reads return 404 (not 403) so user A cannot learn that user B holds a matter at a given slug."
- **Components:** _no linked components_

### Rule 80

The current release does not include prompt-injection scanning, automated `SKILL.md` linting, organisation-level skill allowlists, or per-workspace enable/disable policy.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "The current release does **not** yet cover prompt-injection scanning, automated `SKILL.md` linting, organisation-level skill allowlists, or per-workspace enable/disable policy."
- **Components:** _no linked components_

### Rule 81

Stored prompts and responses are not yet application-layer encrypted.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "Stored prompts/responses are not yet application-layer encrypted — tracked for v0.2."
- **Components:** _no linked components_

### Rule 82

Legalise does not claim certifications it does not hold; no certification had been awarded as of the evaluation release.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/TRUST.md`: "We do not claim certifications we do not hold."
  - `repository/docs/TRUST.md`: "**No certification has been awarded against any framework as of the evaluation release.** The table is planned sequencing, not achieved assurance."
- **Components:** _no linked components_

### Rule 83

Security issues can be reported by email or through GitHub Security Advisories. Researchers are asked to allow 90 days before public disclosure, longer for issues affecting deployed users; there is no paid bug bounty.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/TRUST.md`: "Reports should follow the root [`SECURITY.md`](../SECURITY.md):"
  - `repository/docs/TRUST.md`: "We have no paid bug bounty."
- **Not in the sources:** The quotes do not state the reporting channels, the 90-day disclosure period, or the longer period for issues affecting deployed users.
- **Components:** _no linked components_

### Rule 84

Every artefact is a draft for solicitor review.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/TRUST.md`: "Every artefact is a draft for solicitor review."
- **Components:** _no linked components_

### Rule 85

The evaluation release must not be used for live client matters.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/TRUST.md`: "Do not use this evaluation release for live client matters."
- **Components:** _no linked components_

### Rule 86

The firm using Legalise is the controller and accountable party; solicitors remain personally accountable to the SRA.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/TRUST.md`: "The firm using Legalise is the controller and the accountable party."
  - `repository/docs/TRUST.md`: "Solicitors remain personally accountable to the SRA."
- **Components:** _no linked components_

### Rule 87

Legalise is not a substitute for client KYC, conflict checks, or the firm's money-laundering obligations.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/TRUST.md`: "Not a substitute for client KYC, conflict-checks, or money-laundering obligations under MLR 2017."
  - `repository/docs/TRUST.md`: "Those remain the firm's."
- **Components:** _no linked components_

### Rule 88

The assistant is scoped to one matter and cannot see other matters.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "The assistant is scoped to one matter and cannot see others, and works under a token budget that can truncate."
- **Components:**
  - `backend/app/modules/assistant/pipeline::SYSTEM_PROMPT`, matched on named by the model while reading the business documents

### Rule 89

When a matter is in the C_paused posture, no LLM call is permitted; the gateway raises PrivilegePaused before network traffic.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "`C_paused` | No LLM call permitted. The gateway raises `PrivilegePaused` before any network traffic. Used for highly sensitive material or mid-conflict-check"
- **Components:**
  - `backend/tests/test_smoke_evals::TestPostureRouting.test_c_paused_raises_privilege_paused`, matched on name "privilege" in TestPostureRouting.test_c_paused_raises_privilege_paused; name "paus" in TestPostureRouting.test_c_paused_raises_privilege_paused; name "posture" in TestPostureRouting.test_c_paused_raises_privilege_paused; +1 more

### Rule 90

The matter's privilege posture is read from the database at call time, and posture changes are audited.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "The posture is read from the database **at call time** — not from a value the caller passes — closing the race where a stale `B_mixed` is used after an admin flips to `C_paused`."
  - `repository/docs/TRUST.md`: "The change-of-posture event is audited."
- **Components:** _no linked components_

### Rule 91

The four-eyes setting is off by default. When SIGNOFF_AUTHOR_MUST_DIFFER is enabled, an author cannot sign their own output, though rejecting it remains allowed.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "Firms needing a four-eyes rule can set `SIGNOFF_AUTHOR_MUST_DIFFER`, blocking an author from signing their own output (rejecting stays allowed)."
  - `repository/docs/TRUST.md`: "Off by default, so a sole practitioner can sign their own work."
- **Components:**
  - `backend/tests/test_signoff_api::test_author_must_differ_allows_non_author_signer`, matched on name "author" in test_author_must_differ_allows_non_author_signer; name "allow" in test_author_must_differ_allows_non_author_signer; name "diff" in test_author_must_differ_allows_non_author_signer; +1 more
  - `backend/tests/test_signoff_api::test_author_must_differ_still_allows_self_rejection`, matched on name "author" in test_author_must_differ_still_allows_self_rejection; name "allow" in test_author_must_differ_still_allows_self_rejection; name "diff" in test_author_must_differ_still_allows_self_rejection; +1 more
  - `backend/tests/test_signoff_api::test_author_must_differ_defaults_off`, matched on name "author" in test_author_must_differ_defaults_off; name "diff" in test_author_must_differ_defaults_off; name "default" in test_author_must_differ_defaults_off; +1 more
  - `backend/tests/test_signoff_api::test_author_must_differ_blocks_self_sign`, matched on name "author" in test_author_must_differ_blocks_self_sign; name "diff" in test_author_must_differ_blocks_self_sign; name "block" in test_author_must_differ_blocks_self_sign; +1 more

### Rule 92

For chronology material tainted by disclosed documents, the endpoint withholds event descriptions, source filenames, and proceedings references until the user confirms the CPR 31.22 acknowledgement.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "Legalise treats every document tagged `from_disclosure=True` (with its `disclosure_proceedings_ref`) as carrying the implied undertaking, and any chronology event sourced from such a document as 31.22-tainted."
  - `repository/docs/TRUST.md`: "When a matter has ≥1 tainted event and the user has no `chronology.gate.confirmed` audit row, the chronology endpoint **withholds the event description, source filenames, and proceedings references** — the user sees that gated material exists, not what it says."
  - `repository/docs/TRUST.md`: "Confirmation (a `POST` to `/api/matters/{slug}/chronology/gate` with the acknowledgement text) is logged and unlocks full detail."
- **Components:**
  - `backend/app/modules/chronology/router::confirm_gate`, matched on name "confirm" in confirm_gate; description "impli" in its description; description "undertak" in its description; +15 more
  - `backend/app/modules/chronology/router::_event_is_tainted`, matched on name "taint" in _event_is_tainted; name "event" in _event_is_tainted; path "chronology" in backend/app/modules/chronology/router; +12 more

### Rule 93

Model-backed runs store prompt and response hashes, not the prompts or responses themselves.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "Model-backed runs add `model.call` rows carrying `model_used`, `prompt_hash`, `response_hash`, `token_count`, and `latency_ms` — the prompt and response themselves are **not** stored, only their SHA-256 hashes."
- **Components:** _no linked components_

### Rule 94

A self-hosted deployment requires the operator to supply model-provider credentials; Legalise does not bundle or resell model access.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "A self-hosted deployment requires users to supply their own model provider credentials."
  - `repository/docs/TRUST.md`: "Legalise does not bundle or resell model access."
- **Components:** _no linked components_

### Rule 95

A deployment is one workspace; the beta has no organisation or multi-tenant model.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "**One deployment is one workspace.** No organisation or multi-tenant model in the beta."
- **Components:** _no linked components_

### Rule 96

Skills are imported at a pinned commit SHA. Updating a skill requires a fresh import through the trust ceremony.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/docs/TRUST.md`: "Skills import at a **pinned commit SHA** in the manifest's `source_url`."
  - `repository/docs/TRUST.md`: "Reviewing a skill means reviewing its `SKILL.md` at that SHA; updating it is a fresh import through the trust ceremony, so a prompt change can never reach the runtime silently."
- **Components:**
  - `backend/tests/test_github_import::test_root_skill_md_pinned_and_licensed`, matched on name "pinn" in test_root_skill_md_pinned_and_licensed; path "import" in backend/tests/test_github_import
  - `frontend/src/modules-v2/LawveImport::LawveImport`, matched on named by the model while reading the business documents

### Rule 97

Legalise is not a regulated reserved-activities provider, a court-filing platform, or a source of legal advice.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/docs/TRUST.md`: "This is not legal advice."
  - `repository/docs/TRUST.md`: "This does not make Legalise a regulated practice system."
  - `repository/docs/TRUST.md`: "Not a regulated reserved-activities provider."
  - `repository/docs/TRUST.md`: "Not a court-filing platform."
- **Components:** _no linked components_

### Rule 98

A user cannot access another user’s matter through the tested endpoints; requests to another user’s matter URL return 404, while anonymous GET requests return 401.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/evals/README.md`: "`smoke_cross_user.py` | Auth — access control | Slug tenancy Option A: B can hold A's slug. B hitting A's URL → 404 on 8 endpoints (matter detail, audit, audit chain, chronology, documents GET/POST, privilege PATCH, export POST). Anonymous GET → 401."
- **Components:**
  - `evals/smoke_cross_user::main`, matched on path "smoke_cross_user.py" in evals/smoke_cross_user.py

### Rule 99

Two users can independently hold the same slug; changing one user’s posture does not change the other user’s row.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/evals/README.md`: "`smoke_signup_auto_seed.py` | Auth — signup auto-seed | Register → autoverify → Khan exists with 3 docs + 7 events + pending CPR 31.22 gate. Two users hold the shared slug independently; A's posture flip does not touch B's row."
- **Components:**
  - `evals/smoke_signup_auto_seed::main`, matched on path "smoke_signup_auto_seed.py" in evals/smoke_signup_auto_seed.py

### Rule 100

In the signup-seed flow, registration creates a Khan matter with 3 documents, 7 events, and a pending CPR 31.22 gate.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/evals/README.md`: "`smoke_signup_auto_seed.py` | Auth — signup auto-seed | Register → autoverify → Khan exists with 3 docs + 7 events + pending CPR 31.22 gate. Two users hold the shared slug independently; A's posture flip does not touch B's row."
- **Components:**
  - `evals/smoke_signup_auto_seed::main`, matched on path "smoke_signup_auto_seed.py" in evals/smoke_signup_auto_seed.py

### Rule 101

AI output remains a draft until a named person records a review decision; the decision pins the reviewed output by hash.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "Legalise is a self-hosted workspace and reference implementation: matter policy gates model and skill calls, AI output remains a draft until named human sign-off, and actions and refusals enter a database-enforced hash chain."
  - `repository/README.md`: "A named person reviews it and records a decision."
  - `repository/README.md`: "The decision pins the reviewed output by hash."
  - `repository/README.md`: "**Review and sign-off:** record `signed`, `signed_with_observations`, or `rejected`; pin the reviewed output by hash."
- **Components:** _no linked components_

### Rule 102

Matter actions handled by Legalise are recorded in an append-only, hash-chained audit log. The log is tamper-evident, not tamper-proof.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "Matter actions handled by Legalise write to an append-only, hash-chained audit log."
  - `repository/README.md`: "The log is tamper-evident, not tamper-proof."
  - `repository/README.md`: "The database-enforced audit chain, sign-off gate, export, and offline verifier are implemented and tested."
- **Components:**
  - `backend/tests/test_export_audit_chain::test_export_carries_chain_and_verifies_offline`, matched on name "offline" in test_export_carries_chain_and_verifies_offline; name "verifi" in test_export_carries_chain_and_verifies_offline; name "chain" in test_export_carries_chain_and_verifies_offline
  - `backend/tests/test_audit_chain::test_python_verifier_matches_database_hash_recipe`, matched on name "database" in test_python_verifier_matches_database_hash_recipe; name "verifi" in test_python_verifier_matches_database_hash_recipe; path "chain" in backend/tests/test_audit_chain

### Rule 103

Users bring their own model keys; Legalise does not provide model access.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/README.md`: "Users bring their own model keys."
  - `repository/README.md`: "Legalise does not provide model access."
- **Components:** _no linked components_

### Rule 104

Skills imported into a matter must pass the admission flow and receive matter-level permissions before they can run.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "Each import becomes a draft pinned to a commit SHA."
  - `repository/README.md`: "It must pass the admission flow and receive matter-level permissions before it can run."
- **Components:** _no linked components_

### Rule 105

Legalise is not for live client matters and is not legal advice or a law firm.

- **Verifiable:** ❌ no
- **Sources:**
  - `repository/README.md`: "Not for live client matters."
  - `repository/README.md`: "Not legal advice, not a law firm, not for live client matters."
- **Components:** _no linked components_

### Rule 106

Self-hosting is the supported path; the hosted backend is off.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "The hosted backend is off; self-hosting is the supported path."
- **Components:** _no linked components_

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
