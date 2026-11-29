# EU CRA Hub — AI Product Lifecycle Intelligence (AI-PSLI-01)

Version 0.1.0. A WeWeb Vue 3 coded **element** for the validated local FastAPI v0.2.0 backend. Synthetic demonstration only; not a production release. No database writes or acquisition, no credentials bundled, no simulated fallback data.

## 1. GitHub and WeWeb

Extract this ZIP into a new folder separate from the existing Python backend. The repository root must contain `ww-config.js`, `package.json`, `src/wwElement.vue`.

Create an empty, preferably private, GitHub repository `nvent-eu-cra-ai-psli` (do not reuse another CRA Hub component repository). From the extracted folder in PowerShell:

```powershell
npm install
npm test
npm run build
git init
git add .
git commit -m "Initial AI-PSLI WeWeb frontend"
git branch -M main
git remote add origin https://github.com/<YOUR_ACCOUNT>/nvent-eu-cra-ai-psli.git
git push -u origin main
```

Use your actual approved account and remote. Do not commit credentials, `.env` files, backend data or database schema exports. In WeWeb workspace dashboard, connect GitHub if needed, select **Coded components > Import element**, select the new repository and `main`, complete the build and activate the version. In the editor add **EU CRA Hub — AI Product Lifecycle Intelligence** to the desired page at full width. Official guide: https://developer.weweb.io/development-process.html and https://docs.weweb.io/settings-billing-code-export/workspace-settings/components-tab.html.

## 2. Local API connection (same Windows PC)

The component only accepts `http://127.0.0.1:8000/api/v1` or `http://localhost:8000/api/v1`. It intentionally rejects public or remote API URLs. No token is a WeWeb property; enter it in the Connection panel at runtime. It is retained in memory until disconnect/unmount, not saved in local storage or emitted in events. Do not enter a production token. The code does not provide per-user authorization; use only a trusted development workspace with synthetic data.

Start FastAPI v2 in the Python backend (stop any v1 or v2 instance on port 8000 first). Configure `PSLI_DEV_ORIGINS` to the exact browser origin making the fetch requests (scheme + host + optional port, no trailing slash). In the preview browser DevTools inspect the request Origin or the frame's `location.origin`. For multiple trusted origins use comma-separated exact values. Do not allow arbitrary domains or `*`. Example, replace the placeholder before running:

```powershell
Set-Location P:\
$env:PYTHONPATH = 'P:\src'
$env:PSLI_DEV_ORIGINS = 'https://REPLACE-WITH-ACTUAL-PREVIEW-ORIGIN'
.\.venv\Scripts\python.exe -m uvicorn cra_ai.api.local_app_v2:app --host 127.0.0.1 --port 8000
```

Browser local-network permission, mixed-content restrictions, frame policy or private-network preflight can still prevent requests even with correct CORS. Allow local network access only for the trusted development origin if your browser prompts. If blocked, inspect the browser console and network request and report the exact error. Do not disable browser security, expose port 8000 publicly, or tunnel this temporary bearer-token API. A successful WeWeb cloud import is not proof that the browser can reach a loopback API. Remote users cannot reach your PC through their own loopback.

Second PowerShell terminal:

```powershell
(Get-Content 'P:\.env.api-local' -Raw).Trim() | Set-Clipboard
```

Paste into the Connection panel password field and click Connect. Clear clipboard afterwards if desired. The component starts in read-only mode by default; set `readOnly` to false in the isolated development page to enable **Run demo analysis**. The existing backend admits at most 16 persistent jobs, one active at a time. Prefer reusing completed jobs. No job deletion API exists. Browser refresh requires re-entering the token, but V2 jobs remain on disk.

## 3. Acceptance checklist

- Connect shows API v0.2.0 and fetches 80 master feature definitions and three categories. (The feature table filters by selected category.)
- Unauthorized or wrong token does not connect. Browser network errors show a clear message, not fallback results.
- Enable demo submissions and run one job; verify automatic polling to COMPLETED, 72 synthetic products in the dashboard, and results for IPDU, CDU and GATEWAY.
- Recommendations display similarity and comparable coverage separately; Compare opens per-feature values and differences.
- Lifecycle shows benchmark sample and duration months, or unavailable metrics. Governance remains advisory. Evidence references are synthetic and not independently verified.
- Model performance shows actual API clustering metrics and PCA coordinates. Missing scores show a dash, never zero. PCA coloring is illustrative and does not select an approved model.
- Refresh page, reconnect and select the persisted completed job.
- Disconnect clears displayed data and in-memory token and aborts active requests; server-side jobs are not cancelled.

## 4. Supported and deferred views

| View | Current capability |
|---|---|
| Dashboard | Live run summary and feature coverage |
| Product catalogue | Feature metadata only, no real catalogue CRUD |
| Manufacturer discovery | Explicitly unavailable |
| Product comparison | Compare candidates returned by demo recommendation API; no arbitrary product selection |
| AI recommendations | Cross-manufacturer demo rankings |
| Lifecycle intelligence | Demo benchmark members and summary |
| Evidence management | Demo recommendation evidence and explanations; no upload/verification |
| Governance | Read-only preliminary review; no approval actions |
| Model performance | Clustering metric table and PCA; no real relevance judgments |

## 5. Validation and limitations

17 Node API-client/logic tests passed in the package creation environment, and JS syntax checks passed. These are mocked unit tests, not browser or live HTTP tests. The WeWeb CLI build was not run because npm registry DNS access was unavailable. Run `npm install`, `npm test`, and `npm run build` on your PC, then complete the actual WeWeb preview tests. The component matches the existing Vue 3 element structure and CLI dependency used in the project's Tools Catalogue. Full transactional Supabase repositories, JWT authorization, real dataset collection, model release validation and legal approval remain pending.
