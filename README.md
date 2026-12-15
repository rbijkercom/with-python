# With Python

A small test project: a FastAPI backend and a static frontend that calls it.

```
backend/     FastAPI app (GET /api/health, GET /api/greeting)
frontend/    HTML, CSS, and JavaScript
```

One process serves the page and the API.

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

From the project root, with the virtualenv activated:

```bash
uvicorn backend.app.main:app --reload --port 8000
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). Type a name and submit. The page requests `GET /api/greeting` on the same server.

Interactive API docs: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

## Example

```bash
curl "http://127.0.0.1:8000/api/greeting?name=Ada"
```

```json
{"message":"Hello, Ada."}
```

## Deploy on Render

Render deploys from a Git repository. The blueprint serves the page and the API from one service. The start command binds to Render’s `PORT`:

```bash
uvicorn backend.app.main:app --host 0.0.0.0 --port $PORT
```

### Blueprint

1. In the [Render Dashboard](https://dashboard.render.com), choose **New** → **Blueprint**.
2. Connect the repository that contains this project.
3. Render reads `render.yaml` and creates a free Python web service named `with-python`.
4. Apply the Blueprint. When the deploy finishes, open `https://<your-service>.onrender.com`.

Free web services spin down after a period of inactivity. The first request after that can take a minute while the service wakes up.

### Manual settings

Use these if you create a **Web Service** yourself instead of a Blueprint. Commands are relative to the root directory.

| Setting | Value |
| --- | --- |
| Language | Python 3 |
| Root Directory | `.` |
| Build Command | `pip install -r backend/requirements.txt` |
| Start Command | `uvicorn backend.app.main:app --host 0.0.0.0 --port $PORT` |
| Instance type | Free |
| Health Check Path | `/api/health` |
| Environment | `PYTHON_VERSION` = `3.11.4` |
