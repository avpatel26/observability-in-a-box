# Observability in a Box (Beginner Edition, Docker Compose)

This is a **zero-to-one** observability lab you can run locally with **Docker Compose**.
You get metrics, logs, traces, dashboards, and synthetic checks for a tiny demo app.

## Services

- Demo App (Node.js): emits requests, errors, and latency
- OpenTelemetry Collector: receives telemetry and exposes metrics for Prometheus
- Prometheus: scrapes metrics (including OTEL collector and blackbox probes)
- Grafana: dashboards and Explore for logs/traces
- Loki: log database (receives logs from OTEL collector)
- Tempo: trace backend (receives traces from OTEL collector)
- Blackbox Exporter: performs HTTP probes against the app `/health`

## Quick start

1) Install Docker Desktop.
2) In this folder, run:
```bash
docker compose up --build
```
3) Open:
- Grafana: http://localhost:3000  (user: `admin`, pass: `admin`)
- Prometheus: http://localhost:9090
- App: http://localhost:8088
- Blackbox target (app health): http://localhost:8088/health

4) Generate traffic in another terminal:
```bash
npm i -g k6 || true
k6 run app/tests/k6/traffic.js --env BASE_URL=http://localhost:8088
```
5) In Grafana:
- Add the pre-provisioned data sources (Prometheus/Loki/Tempo are auto-configured).
- Explore → Traces → service `o11y-demo`.
- Explore → Logs → search `{service_name="o11y-demo"}`.
- Import dashboards from `grafana/dashboards/*.json` (optional starter dashboards).

## Repo structure

```
observability-in-a-box/
├─ docker-compose.yml
├─ otel/otel-collector-config.yaml
├─ prometheus/prometheus.yml
├─ grafana/provisioning/datasources/datasources.yaml
├─ grafana/dashboards/
├─ loki/loki-config.yaml
├─ tempo/tempo.yaml
└─ app/
   ├─ Dockerfile
   ├─ package.json
   ├─ server.js
   └─ otel.js
```

## What to say in interviews

- **Metrics**: Prometheus scrapes the OTEL collector’s `/metrics`, which aggregates app metrics sent via OTLP. You can see RPS, error rate, latency.
- **Logs**: App → OTEL collector → Loki. Query logs in Grafana Explore with `{service_name="o11y-demo"}` and correlate with traces.
- **Traces**: App → OTEL collector → Tempo. View spans in Grafana Explore/Tempo.
- **Synthetic checks**: Blackbox exporter probes `/health` and exposes probe results as metrics to Prometheus.

## Next steps (stretch goals)

- Convert this to Kubernetes using Kind + Helm (production-like).
- Add SLOs and alerting rules in Prometheus.
- Route alerts to Slack via Alertmanager.
- Add a second service to visualize distributed traces across services.
