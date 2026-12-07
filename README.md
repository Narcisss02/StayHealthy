# StayHealthy
A web application to manage gym workouts, track progress, and organize fitness routines.

## Data model
| Field | Type | Notes |
| --- | --- | --- |
| **Title** | text | required, max 100 chars, workout name |
| **Completed** | boolean | toggled from the list, default false (Planned/Done) |
| **Difficulty** | fixed values | Easy, Medium, Intense |
| **Type** | relation | Strength, Cardio, Flexibility |
| **Member** | relation | the owner of the item (from week 11) |

Sample data used across all stages:
1. Leg Day Workout, planned, Intense
2. Morning Run 5km, done, Medium
3. Yoga & Stretching, planned, Easy

## AI usage
| Tool | Used for |
| --- | --- |
| Gemini | Assisting with validating the code for the initial stage of project for HTML and CSS, and project structure based on the assignment PDF. |

Details per stage:
* **Stage 1:** Used Gemini to generate the grid/flexbox layout, CSS variables for dark mode, and adapt the gym theme for the static HTML/CSS mockup.
* **Stage 2:** Discussed converting HTML data into a JS array of objects and implementing immutable functions (`map`, `filter`, `reduce`) for the app logic.
* **Stage 3:** Asked for explanations on initializing the Vite project, cleaning up boilerplate files safely, and understanding JSX syntax differences.
* **Stage 4:** Used the AI to understand React component architecture, passing data via `props`, and rendering lists dynamically with `map()` and unique keys.
* **Stage 5:** Discussed managing local state with `useState`, passing callback functions as props for inverse data flow, and dynamically toggling the global theme.
* **Stage 6:** (Custom): Premium UI, State Navigation & Form Prep
The application has been completely revamped to feature a premium fitness club design (StayFit theme). It now includes multi-page state navigation, dynamic motivational coaching, and advanced interactive UI components (hover animations, cascading page transitions). Form prep is included for adding sessions and tracking progress locally.
* **Stage 7:** Used Gemini to implement the controlled form (`TaskForm.jsx`) with validation, extend `api.js` with `POST`, `PATCH`, and `DELETE` requests via a shared `request` wrapper, and add `tw.json` plus `data-testid` attributes for automated testing.
* **Stage 8:** Discussed setting up `react-router-dom` with a shared `Layout` (`NavLink` and `Outlet`), creating the detail page (`/antrenamente/:id`) using `useParams`, adding the 404 page, and migrating component styles into dedicated `.module.css` files.
* **Stage 9:** own backend
json-server is gone. The API is an Express server in `backend/`, with REST routes, server-side validation and CORS. Data is still kept in memory and resets on restart.
## Stage 10: MariaDB and full CRUD

MariaDB runs in Docker. Data lives in three tables (`users`, `categorii`, `antrenamente`), with foreign keys, parameterized queries and a `LEFT JOIN` that brings the category name with every workout. Editing and deleting are available on the detail page.

## How to run
```bash
cd backend && npm install && npm run dev   # terminal 1, port 3001
cd frontend && npm install && npm run dev  # terminal 2, port 5173

cp .env.example .env
cp backend/.env.example backend/.env
docker compose up -d
```

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: loading data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [ ] Stage 11: authentication with JWT

## Stage 1 Checklist (To be filled after git push)
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S1-R1 | README: description, fields, sample data, how to run | https://github.com/Narcisss02/StayHealthy/blob/c97e726ba6f963bfd833efe8704faef8e88d593e/README.md?plain=1#L1-L16 | read |
| S1-R2 | AI usage section | https://github.com/Narcisss02/StayHealthy/blob/c97e726ba6f963bfd833efe8704faef8e88d593e/README.md?plain=1#L18-L25 | read |
| S1-R3 | AI log for stage 1 | https://github.com/Narcisss02/StayHealthy/blob/main/ai-log/etapa-01.md | read |
| S1-R4 | header, form (text + select), 3 cards with own data | https://github.com/Narcisss02/StayHealthy/blob/c97e726ba6f963bfd833efe8704faef8e88d593e/index.html#L10-L58 | open the page |
| S1-R5 | finished card looks different | https://github.com/Narcisss02/StayHealthy/blob/c97e726ba6f963bfd833efe8704faef8e88d593e/CSS/style.css#L147-L153 | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | https://github.com/Narcisss02/StayHealthy/blob/a11efb51e3fbb65f9ad7a59d3a5282801a18aaa9/CSS/style.css#L169-L173 | resize < 700px |
| S1-R7 | visible focus, readable dark theme | https://github.com/Narcisss02/StayHealthy/blob/a11efb51e3fbb65f9ad7a59d3a5282801a18aaa9/CSS/style.css#L163-L185 | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | c97e726ba6f963bfd833efe8704faef8e88d593e | commit history |

## Stage 2 Checklist (To be filled after git push)
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | https://github.com/Narcisss02/StayHealthy/blob/40c3181c069fb823d3a618d415493e32454e8c0d/index.html#L67 | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | https://github.com/Narcisss02/StayHealthy/blob/40c3181c069fb823d3a618d415493e32454e8c0d/antrenamente.js#L1-L5 | read |
| S2-R3 | list, count, search, add, toggle, delete | https://github.com/Narcisss02/StayHealthy/blob/40c3181c069fb823d3a618d415493e32454e8c0d/antrenamente.js#L9-L53 | console output |
| S2-R4 | add rejects empty name and invalid tag | https://github.com/Narcisss02/StayHealthy/blob/40c3181c069fb823d3a618d415493e32454e8c0d/antrenamente.js#L28-L36 | last 2 console lines |
| S2-R5 | original array unchanged after add | https://github.com/Narcisss02/StayHealthy/blob/40c3181c069fb823d3a618d415493e32454e8c0d/antrenamente.js#L64 | console line |
| S2-R6 | README Stage 2 section + AI log | https://github.com/Narcisss02/StayHealthy/blob/40c3181c069fb823d3a618d415493e32454e8c0d/README.md?plain=1#L32 | read |
| S2-R7 | commit "Stage 2" pushed | 40c3181c069fb823d3a618d415493e32454e8c0d | commit history |

## Stage 3 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S3-R1 | npm run dev starts without errors | https://github.com/Narcisss02/StayHealthy/blob/034147abdef8bb44bd49be36a687b6f1520abd1e/frontend/package.json | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | https://github.com/Narcisss02/StayHealthy/blob/034147abdef8bb44bd49be36a687b6f1520abd1e/frontend/src/App.jsx#L12-L20 | edit data, save |
| S3-R3 | data from README, not from the example | https://github.com/Narcisss02/StayHealthy/blob/034147abdef8bb44bd49be36a687b6f1520abd1e/frontend/src/App.jsx#L3-L7 | compare with README |
| S3-R4 | stage 1 styles reused | https://github.com/Narcisss02/StayHealthy/blob/034147abdef8bb44bd49be36a687b6f1520abd1e/frontend/src/App.css | look at the page |
| S3-R5 | node_modules ignored, build passes | https://github.com/Narcisss02/StayHealthy/blob/034147abdef8bb44bd49be36a687b6f1520abd1e/frontend/.gitignore | npm run build |
| S3-R6 | README Stage 3 section + AI log | https://github.com/Narcisss02/StayHealthy/blob/034147abdef8bb44bd49be36a687b6f1520abd1e/README.md#L59-L69 | read |
| S3-R7 | commit "Stage 3" pushed | 4b929a838fd2ad5fa4fd2e456e128761bde45747 | commit history |

## Stage 4 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S4-R1 | 2+ components in src/components/ | https://github.com/Narcisss02/StayHealthy/tree/main/frontend/src/components | open folder |
| S4-R2 | card receives data through props | https://github.com/Narcisss02/StayHealthy/blob/7a6918915e3486cede5f71e59dea8ae6455083a2/frontend/src/components/AntrenamentCard.jsx#L3 | read |
| S4-R3 | map + key={id}, no console warnings | https://github.com/Narcisss02/StayHealthy/blob/7a6918915e3486cede5f71e59dea8ae6455083a2/frontend/src/components/AntrenamentList.jsx#L10 | F12, Console |
| S4-R4 | message for empty list | https://github.com/Narcisss02/StayHealthy/blob/7a6918915e3486cede5f71e59dea8ae6455083a2/frontend/src/components/AntrenamentList.jsx#L4 | set array to [] |
| S4-R5 | state changes the card look | https://github.com/Narcisss02/StayHealthy/blob/7a6918915e3486cede5f71e59dea8ae6455083a2/frontend/src/components/AntrenamentCard.jsx#L5 | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | https://github.com/Narcisss02/StayHealthy/blob/main/README.md | read |
| S4-R7 | commit "Stage 4" pushed | https://github.com/Narcisss02/StayHealthy/commit/113bf8994407cf975a55da0fd2f3a7dfb8e3a265 | commit history |

## Stage 5 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S5-R1 | list kept in useState, in App | https://github.com/Narcisss02/StayHealthy/blob/f2c3854b4b4b1f704f4c63e5c80612b6ebd0dda5/frontend/src/App.jsx#L15 | read |
| S5-R2 | toggling changes state and card look | https://github.com/Narcisss02/StayHealthy/blob/f2c3854b4b4b1f704f4c63e5c80612b6ebd0dda5/frontend/src/App.jsx#L18-L22
https://github.com/Narcisss02/StayHealthy/blob/f2c3854b4b4b1f704f4c63e5c80612b6ebd0dda5/frontend/src/components/AntrenamentCard.jsx#L5 | click a checkbox |
| S5-R3 | delete removes the item | https://github.com/Narcisss02/StayHealthy/blob/f2c3854b4b4b1f704f4c63e5c80612b6ebd0dda5/frontend/src/App.jsx#L24-L26 | click Delete |
| S5-R4 | header counter derived, not in state | https://github.com/Narcisss02/StayHealthy/blob/f2c3854b4b4b1f704f4c63e5c80612b6ebd0dda5/frontend/src/App.jsx#L35 | toggle, watch header |
| S5-R5 | immutable updates (no push, splice) | https://github.com/Narcisss02/StayHealthy/blob/f2c3854b4b4b1f704f4c63e5c80612b6ebd0dda5/frontend/src/App.jsx#L18-L26 | read |
| S5-R6 | light/dark toggle: state + data-theme | https://github.com/Narcisss02/StayHealthy/blob/f2c3854b4b4b1f704f4c63e5c80612b6ebd0dda5/frontend/src/App.jsx#L28-L32
https://github.com/Narcisss02/StayHealthy/blob/f2c3854b4b4b1f704f4c63e5c80612b6ebd0dda5/frontend/src/App.css#L32 | click the button |
| S5-R7 | no console warnings; README + AI log | https://github.com/Narcisss02/StayHealthy/blob/f2c3854b4b4b1f704f4c63e5c80612b6ebd0dda5/README.md?plain=1#L89-L99 | F12, Console |
| S5-R8 | commit "Stage 5" pushed | https://github.com/Narcisss02/StayHealthy/commit/6086469402465c5182ebe32e7ca9fb422d10ac14 | commit history |

## Custom Personalization (StayFit Theme) & Stage 7 Prep
The application has been completely revamped to feature a premium fitness club design (inspired by StayFit). It now includes multi-page state navigation, dynamic motivational coaching, and advanced interactive UI components.

**New Features Implemented:**
- **State-based Navigation:** Seamless switching between *Antrenamente*, *Abonamente*, and *Exerciții* without page reloads.
- **Dynamic Coach:** A motivational coach section that rotates quotes every 5 seconds using `useEffect` and `setInterval`.
- **Advanced UI/UX:** Cascading Fade-In animations, premium dark/light mode toggle, hover effects (`transform` & `transition`), and expandable exercise cards.
- **Session Tracking:** Added a progress bar (range slider) for each workout and a form to add new sessions dynamically to the local state.

## Stage 6 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S6-R1 | npm run api starts, route shows JSON | https://github.com/Narcisss02/StayHealthy/blob/cfc0a4e1daf534b62c45c8421b30c7812493895b/frontend/package.json#L11 | open localhost:3001/antrenamente |
| S6-R2 | data no longer in React code | https://github.com/Narcisss02/StayHealthy/blob/cfc0a4e1daf534b62c45c8421b30c7812493895b/frontend/src/App.jsx#L82-L90 | read |
| S6-R3 | loading message while waiting | https://github.com/Narcisss02/StayHealthy/blob/cfc0a4e1daf534b62c45c8421b30c7812493895b/frontend/src/App.jsx#L238 | --delay 4000 |
| S6-R4 | error message when API is down | https://github.com/Narcisss02/StayHealthy/blob/cfc0a4e1daf534b62c45c8421b30c7812493895b/frontend/src/App.jsx#L239 | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | https://github.com/Narcisss02/StayHealthy/blob/cfc0a4e1daf534b62c45c8421b30c7812493895b/frontend/src/api.js#L4-L10 | search for fetch |
| S6-R6 | README Stage 6 section + AI log | https://github.com/Narcisss02/StayHealthy/blob/cfc0a4e1daf534b62c45c8421b30c7812493895b/README.md?plain=1#L109-L126| read |
| S6-R7 | commit "Stage 6" pushed | https://github.com/Narcisss02/StayHealthy/commit/81b7f296f5a3e27f291ab425ace4408df8e72193 | commit history |
## Stage 7 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | controlled form: value + onChange on every field | https://github.com/Narcisss02/StayHealthy/blob/847f51471155cf21047b4459ce3f641a8109572d/frontend/src/components/AntrenamentForm.jsx#L44-L70 | read |
| S7-R2 | empty title shows an error, nothing is sent | https://github.com/Narcisss02/StayHealthy/blob/847f51471155cf21047b4459ce3f641a8109572d/frontend/src/components/AntrenamentForm.jsx#L16-L21 | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | https://github.com/Narcisss02/StayHealthy/blob/847f51471155cf21047b4459ce3f641a8109572d/frontend/src/App.jsx#L18-L21 <br> https://github.com/Narcisss02/StayHealthy/blob/847f51471155cf21047b4459ce3f641a8109572d/frontend/src/api.js#L19-L21 | add, refresh |
| S7-R4 | toggle and delete survive refresh | https://github.com/Narcisss02/StayHealthy/blob/847f51471155cf21047b4459ce3f641a8109572d/frontend/src/App.jsx#L23-L40 | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | https://github.com/Narcisss02/StayHealthy/blob/847f51471155cf21047b4459ce3f641a8109572d/frontend/src/components/AntrenamentForm.jsx#L23-L41 | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | https://github.com/Narcisss02/StayHealthy/blob/847f51471155cf21047b4459ce3f641a8109572d/tw.json#L1-L6 <br> https://github.com/Narcisss02/StayHealthy/blob/847f51471155cf21047b4459ce3f641a8109572d/frontend/src/components/AntrenamentCard.jsx#L4-L30 | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | https://github.com/Narcisss02/StayHealthy/blob/847f51471155cf21047b4459ce3f641a8109572d/ai-log/etapa-07.md#L1-L25 | read |
| S7-R8 | commit "Stage 7" pushed | https://github.com/Narcisss02/StayHealthy/commit/847f51471155cf21047b4459ce3f641a8109572d | commit history |

## Stage 8 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S8-R1 | header navigation changes page without reload | https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/App.jsx , https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/components/Layout.jsx#L26-L39 | click links, watch Network |
| S8-R2 | click on an item opens its detail page | https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/components/AntrenamentCard.jsx#L22-L28 , https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/pages/AntrenamentDetaliuPage.jsx | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/pages/AntrenamentDetaliuPage.jsx#L13-L51 | refresh /antrenamente/1, open /antrenamente/999 |
| S8-R4 | unknown URL shows the app 404 page | https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/App.jsx#L19 , https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/pages/NotFoundPage.jsx | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | https://github.com/Narcisss02/StayHealthy/tree/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/components , https://github.com/Narcisss02/StayHealthy/tree/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/pages , https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/index.css | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /antrenamente/:id | https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/components/Layout.jsx , https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/components/AntrenamentCard.jsx , https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/pages/AntrenamentDetaliuPage.jsx , https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/frontend/src/pages/NotFoundPage.jsx | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/README.md , https://github.com/Narcisss02/StayHealthy/blob/68129d404bb4ecaebee93e7382ddca730b4275dc/ai-log/etapa-08.md | read |
| S8-R8 | commit "Stage 8" pushed | https://github.com/Narcisss02/StayHealthy/commit/68129d404bb4ecaebee93e7382ddca730b4275dc | commit history |

## Stage 9 Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S9-R1 | npm run dev in backend/ starts the API on 3001 | https://github.com/Narcisss02/StayHealthy/blob/19b338d9d257af0ad7649d4f792da0f652dfb202/backend/package.json , https://github.com/Narcisss02/StayHealthy/blob/19b338d9d257af0ad7649d4f792da0f652dfb202/backend/src/server.js | run it, open /health |
| S9-R2 | all five routes answer with the right codes | https://github.com/Narcisss02/StayHealthy/blob/19b338d9d257af0ad7649d4f792da0f652dfb202/backend/src/routes/antrenamente.js#L26-L67 | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | https://github.com/Narcisss02/StayHealthy/blob/19b338d9d257af0ad7649d4f792da0f652dfb202/backend/src/validation.js#L5-L49 | POST with empty title |
| S9-R4 | React app works with json-server removed | https://github.com/Narcisss02/StayHealthy/blob/19b338d9d257af0ad7649d4f792da0f652dfb202/frontend/package.json , https://github.com/Narcisss02/StayHealthy/blob/19b338d9d257af0ad7649d4f792da0f652dfb202/frontend/src/api.js#L9-L12 | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | https://github.com/Narcisss02/StayHealthy/blob/19b338d9d257af0ad7649d4f792da0f652dfb202/backend/src/app.js#L7 | open console |
| S9-R6 | README Stage 9 section + AI log | https://github.com/Narcisss02/StayHealthy/blob/19b338d9d257af0ad7649d4f792da0f652dfb202/README.md , https://github.com/Narcisss02/StayHealthy/blob/19b338d9d257af0ad7649d4f792da0f652dfb202/ai-log/etapa-09.md | read |
| S9-R7 | commit "Stage 9" pushed | https://github.com/Narcisss02/StayHealthy/commit/19b338d9d257af0ad7649d4f792da0f652dfb202 | commit history |

### Verification checklist (Stage 10)

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S10-R1 | three tables with primary and foreign keys | https://github.com/Narcisss02/StayHealthy/blob/8f7dc61b95ad54eca716778efd866ffd4428ce4e/database/schema.sql#L13-L43 | read |
| S10-R2 | data survives server and container restart | https://github.com/Narcisss02/StayHealthy/blob/8f7dc61b95ad54eca716778efd866ffd4428ce4e/docker-compose.yml | restart, refresh |
| S10-R3 | list shows the category name via JOIN | https://github.com/Narcisss02/StayHealthy/blob/8f7dc61b95ad54eca716778efd866ffd4428ce4e/backend/src/routes/antrenamente.js#L10-L15 | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | https://github.com/Narcisss02/StayHealthy/blob/8f7dc61b95ad54eca716778efd866ffd4428ce4e/frontend/src/pages/AntrenamentDetaliuPage.jsx | try each |
| S10-R5 | no SQL built from client values | https://github.com/Narcisss02/StayHealthy/blob/8f7dc61b95ad54eca716778efd866ffd4428ce4e/backend/src/routes/antrenamente.js | search for `${` in queries |
| S10-R6 | `.env` not on GitHub, app user is not root | https://github.com/Narcisss02/StayHealthy/blob/8f7dc61b95ad54eca716778efd866ffd4428ce4e/.gitignore , https://github.com/Narcisss02/StayHealthy/blob/8f7dc61b95ad54eca716778efd866ffd4428ce4e/backend/.env.example | repo file list |
| S10-R7 | `compose up` starts the DB, `down -v` resets it | https://github.com/Narcisss02/StayHealthy/blob/8f7dc61b95ad54eca716778efd866ffd4428ce4e/docker-compose.yml | run both |
| S10-R8 | README Stage 10 section + AI log | https://github.com/Narcisss02/StayHealthy/blob/8f7dc61b95ad54eca716778efd866ffd4428ce4e/README.md , https://github.com/Narcisss02/StayHealthy/blob/8f7dc61b95ad54eca716778efd866ffd4428ce4e/ai-log/etapa-10.md | read |
| S10-R9 | commit "Stage 10" pushed | https://github.com/Narcisss02/StayHealthy/commit/8f7dc61b95ad54eca716778efd866ffd4428ce4e | commit history |
