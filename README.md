# With Python

A small test project: a FastAPI backend and a static frontend that calls it.

```
backend/     FastAPI app (GET /api/health, GET /api/greeting)
frontend/    HTML, CSS, and JavaScript
```

The frontend runs on port 8080. The API runs on port 8000. The backend allows those browser origins so the page can call it.

## Setup

From the project root:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

On Windows, activate with `.venv\Scripts\activate`.

## Run

Start the API (leave this terminal open):

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

In a second terminal, serve the frontend:

```bash
cd frontend
python3 -m http.server 8080
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080). Type a name and submit. The page requests `GET http://127.0.0.1:8000/api/greeting?name=...` and shows the message.

Interactive API docs: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

## Example

```bash
curl "http://127.0.0.1:8000/api/greeting?name=Ada"
```

```json
{"message":"Hello, Ada."}
```

## Deploy the API on Render

Render deploys from a Git repository (GitHub, GitLab, or Bitbucket). Push this project, then use the Blueprint at the repo root. `render.yaml` deploys only the FastAPI app. The frontend stays local.

The start command binds to Render’s `PORT` and listens on all interfaces:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

### Blueprint

1. In the [Render Dashboard](https://dashboard.render.com), choose **New** → **Blueprint**.
2. Connect the repository that contains this project.
3. Render reads `render.yaml` and creates a free Python web service named `with-python`.
4. Apply the Blueprint. When the deploy finishes, open `https://<your-service>.onrender.com/api/greeting?name=Ada`.

Free web services spin down after a period of inactivity. The first request after that can take a minute while the service wakes up.

### Manual settings

Use these if you create a **Web Service** yourself instead of a Blueprint. Commands are relative to the root directory.

| Setting | Value |
| --- | --- |
| Language | Python 3 |
| Root Directory | `backend` |
| Build Command | `pip install -r requirements.txt` |
| Start Command | `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |
| Instance type | Free |
| Health Check Path | `/api/health` |
| Environment | `PYTHON_VERSION` = `3.11.4` |
