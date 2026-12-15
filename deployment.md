# Deployment

One GitHub repo. One Render service serves the page and the API.

```mermaid
flowchart LR
  repo["GitHub<br/>rbijkercom/with-python"]
  render["Render service<br/>with-python"]
  site["with-python.onrender.com"]
  cli["Render CLI<br/>on this machine"]

  repo -->|"backend/ and frontend/"| render
  render --> site
  cli -->|"redeploy the same service"| render
```

The browser loads the page from the Render URL and calls `GET /api/greeting` on that same address.
