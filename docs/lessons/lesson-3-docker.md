# Lesson 3 – Docker & Local Environment

**Goal:** Transform the deployment diagram into a working local containerized infrastructure.
**Result:** `docker/docker-compose.yaml`, Nginx reverse proxy configurations, environment templates, and local execution pipelines.

## 1. Directory Structure

```
docker/
  docker-compose.yaml
  .env.example
  nginx/
    frontend.conf
    backend.conf
  postgres/initdb/
    initdb.sql
```

## 2. Docker Compose Configuration

The Compose file establishes services mapped to deployment nodes:
- `frontend-server` (`nginx:alpine`): Serves `src/fe/src` / static files on port 8080.
- `backend-server` (`nginx:alpine`): Reverse proxies incoming `/api/` traffic to `http://app:3000/` on port 8081.
- `app`: Node.js / PHP service executing on internal port 3000.
- `db`: Relational database container with persistent data volume and healthcheck.

Network isolation:
- `frontend_net`: Connects browser requests to `frontend-server` and `backend-server`.
- `backend_net`: Internal private bridge allowing only `backend-server` and `app` to access the database.

## 3. Host Volume Mounts & Live Reloading

Source files are mounted from the host:
- Frontend modifications in `src/fe/src/` reflect immediately upon browser refresh without rebuilding images.
- Backend code in `src/be/src/` is watched by a file monitor (`nodemon -L`), auto-restarting the server upon file modification.

## 4. Nginx Configurations

- **Frontend Nginx (`frontend.conf`):**
  ```nginx
  server {
      listen 80;
      root /usr/share/nginx/html;
      index index.html home.html;
      location / {
          try_files $uri $uri/ /home.html;
      }
  }
  ```
- **Backend Nginx (`backend.conf`):**
  ```nginx
  server {
      listen 80;
      location /api/ {
          proxy_pass http://app:3000/;
          proxy_set_header Host $host;
          proxy_set_header X-Real-IP $remote_addr;
      }
  }
  ```

## 5. Startup and Verification

```powershell
Copy-Item docker\.env.example docker\.env
docker compose -f docker\docker-compose.yaml up --build -d
docker compose -f docker\docker-compose.yaml ps
```

Verify service availability:
- Frontend: <http://localhost:8080>
- API Health Check: <http://localhost:8081/api/health>

## Commit

```powershell
git add docker
git commit -m "lesson 3: docker environment and container configuration"
```

