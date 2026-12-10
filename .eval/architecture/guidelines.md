# Guidelines

Conventions backed by **≥2** real, verbatim code examples. Anything with fewer is omitted below.

## Implement FastAPI route handlers as asynchronous functions where the endpoint flow is asynchronous.

- `backend/app/api/document_routes/anonymisation.py`:

  ```
  async def post_anonymise_document(
  ```

- `backend/app/api/document_routes/anonymisation.py`:

  ```
  async def get_anonymise_document(
  ```

- `backend/app/api/document_routes/body_versions.py`:

  ```
  async def post_edit_instruction(
  ```

- `backend/app/api/document_routes/body_versions.py`:

  ```
  async def post_manual_document_version(
  ```

## Define explicit Pydantic models for API request and response payloads.

- `backend/app/api/admin_users.py`:

  ```
  class RoleChangeRequest(BaseModel):
  ```

- `backend/app/api/admin_users.py`:

  ```
  class UserRoleOut(BaseModel):
  ```

- `backend/app/api/advice_boundary.py`:

  ```
  class CheckRequest(BaseModel):
  ```

- `backend/app/api/advice_boundary.py`:

  ```
  class CheckResponse(BaseModel):
  ```

## For online Alembic migrations, use the async engine and connection lifecycle rather than bypassing the migration connection.

- `backend/alembic/env.py`:

  ```
  async def run_async_migrations() -> None:
  ```

- `backend/alembic/env.py`:

  ```
  async with connectable.connect() as connection:
  ```
