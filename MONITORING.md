# Performance monitoring with Prometheus and Grafana

This project exposes Prometheus metrics at **`/api/metrics`** and can be monitored with Prometheus and Grafana.

## Prerequisites

- **Docker** and **Docker Compose** (e.g. [Docker Desktop](https://www.docker.com/products/docker-desktop/) on Windows)
- Next.js app running (so Prometheus can scrape it)

## Quick start

### 1. Start the Next.js app

From the project root:

```bash
npm run dev
```

The app (and metrics) will be at http://localhost:3000. Metrics: http://localhost:3000/api/metrics

### 2. Start Prometheus and Grafana

In another terminal, from the project root:

```bash
docker compose up -d
```

- **Prometheus**: http://localhost:9090  
- **Grafana**: http://localhost:3001  

### 3. Open Grafana

1. Go to http://localhost:3001
2. Log in with **admin** / **admin** (change password when prompted)
3. Go to **Dashboards** → **Next.js Performance** to see the pre-configured performance dashboard

## What is monitored

The **Next.js Performance** dashboard shows:

- **Node.js heap used** – memory used by the Node process
- **Node.js heap total** – total heap size
- **Event loop lag** – delay of the Node.js event loop (high values can mean the app is busy or blocked)
- **Active handles** – open handles (e.g. sockets, timers)
- **Active requests** – in-flight requests
- **Process CPU time** – CPU usage of the Next.js process

All metrics are scraped from the app’s `/api/metrics` endpoint every 10 seconds.

## Configuration

- **Prometheus**: `prometheus/prometheus.yml`  
  The app is scraped at `http://host.docker.internal:3000/api/metrics` so that Docker can reach the Next.js server on the host.

- **Grafana**:  
  - Data source: `grafana/provisioning/datasources/datasources.yml`  
  - Dashboards: `grafana/provisioning/dashboards/`

## Stop the stack

```bash
docker compose down
```

To remove Grafana’s stored data as well:

```bash
docker compose down -v
```
