# Stage 10: AI log

## Tools

* Gemini

## Conversations

* https://share.gemini.google/HVJK7fUbyCW2

## Key requests

### 1. Setting up MariaDB in Docker and database schema

* Asked: Analyze the Stage 10 guide and provide the configuration and code changes needed to migrate StayHealthy to MariaDB with Docker and full CRUD.

* Got: Gemini provided `docker-compose.yml`, `.env.example`, and `database/schema.sql` with three relational tables (`users`, `categorii`, `antrenamente`), foreign keys (`ON DELETE CASCADE`, `ON DELETE SET NULL`), and `utf8mb4` encoding.

* Changed or rejected: Adapted table and column names to match the StayHealthy domain (`antrenamente`, `dificultate`, `finalizat`, `progres`).

### 2. Updating the Express backend with parameterized queries and JOINs

* Asked: Refactor the backend routes and validation to persist data in MariaDB instead of in-memory arrays.

* Got: Gemini provided the `mysql2/promise` connection pool (`backend/src/db.js`), startup DB health check in `server.js`, parameterized SQL queries, a `LEFT JOIN` to fetch `categorie_nume`, a `/categorii` endpoint, and foreign key error handling (`ER_NO_REFERENCED_ROW_2` mapped to HTTP `400`).

* Changed or rejected: Kept as suggested.

### 3. Making `TaskForm` reusable and completing CRUD on the detail page

* Asked: Update the frontend so items display categories and can be edited or deleted from the detail view.

* Got: Gemini updated `tw.json`, `api.js` (`fetchCategorii`), `AntrenamentCard.jsx`, `AntrenamentePage.jsx` (using `Promise.all`), generalized `TaskForm.jsx` to handle both creation and editing, and rewrote `AntrenamentDetaliuPage.jsx` with inline edit/delete states.

* Changed or rejected: Kept as suggested.

### 4. Connecting DataGrip to the Dockerized MariaDB instance

* Asked: How to connect DataGrip to the MariaDB container to inspect the tables and run SQL queries.

* Got: Gemini provided the connection parameters (`localhost:3306`, credentials from `.env`), driver setup steps, and instructions for refreshing schemas after Docker volume resets.

* Changed or rejected: Followed the steps and verified the initial seed data and `LEFT JOIN` results in DataGrip.

## What I learned / what did not work

I learned how to containerize MariaDB with Docker Compose, persist data across restarts using named volumes, and reset the schema cleanly with `docker compose down -v`. On the backend, I learned how to use a `mysql2` connection pool, prevent SQL injection with parameterized queries (`?`), combine related tables via `LEFT JOIN`, and convert MariaDB integer booleans (`0`/`1`) back to JavaScript booleans. On the frontend, I learned how to generalize a single form component (`TaskForm`) for both creating and editing resources.