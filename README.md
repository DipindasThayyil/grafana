# Grafana Dashboards

A collection of Grafana dashboard JSON files for monitoring Kubernetes, CloudNativePG, n8n, and PostgreSQL.

## Dashboards

### Kubernetes (`dashboards/kubernetes/`)

| File | Grafana ID | Description |
|------|-----------|-------------|
| `k8s-namespaces.json` | [15758](https://grafana.com/grafana/dashboards/15758) | Kubernetes Namespaces view — CPU, memory, network per namespace |
| `k8s-views-global.json` | [15757](https://grafana.com/grafana/dashboards/15757) | Kubernetes Global view — cluster-wide overview |
| `k8s-views-nodes.json` | [15760](https://grafana.com/grafana/dashboards/15760) | Kubernetes Nodes view — per-node resource usage |
| `k8s-views-pods.json` | [15761](https://grafana.com/grafana/dashboards/15761) | Kubernetes Pods view — per-pod metrics |

**Source:** [dotdc/grafana-dashboards-kubernetes](https://github.com/dotdc/grafana-dashboards-kubernetes)
**Datasource:** Prometheus (kube-prometheus-stack)

### CloudNativePG (`dashboards/cnpg/`)

| File | Grafana ID | Description |
|------|-----------|-------------|
| `cnpg-cluster.json` | [20417](https://grafana.com/grafana/dashboards/20417) | CloudNativePG cluster monitoring (from Grafana.com) |
| `cnpg-cluster-official.json` | — | CloudNativePG official dashboard (from GitHub repo) |

**Source:** [cloudnative-pg/grafana-dashboards](https://github.com/cloudnative-pg/grafana-dashboards)
**Datasource:** Prometheus

### n8n (`dashboards/n8n/`)

| File | Grafana ID | Description |
|------|-----------|-------------|
| `n8n-system-health-overview.json` | [24474](https://grafana.com/grafana/dashboards/24474) | n8n runtime health — CPU, memory, heap, GC, event loop |
| `n8n-workflow-execution-analytics.json` | [24475](https://grafana.com/grafana/dashboards/24475) | n8n workflow analytics — execution stats, success rates, bottlenecks |

**Source:** [nluecke/grafana-n8n-dashboards](https://github.com/nluecke/grafana-n8n-dashboards)
**Datasource:** Prometheus (system health), PostgreSQL (workflow analytics)

### PostgreSQL (`dashboards/postgres/`)

| File | Grafana ID | Description |
|------|-----------|-------------|
| `postgresql-database.json` | [9628](https://grafana.com/grafana/dashboards/9628) | PostgreSQL Database — detailed per-database metrics |
| `postgresql-overview.json` | [455](https://grafana.com/grafana/dashboards/455) | PostgreSQL Overview — connections, locks, replication, throughput |

**Datasource:** Prometheus (postgres_exporter)

## How to Import

1. Open Grafana → **Dashboards** → **Import**
2. Upload the `.json` file or paste its contents
3. Select the appropriate datasource (Prometheus / PostgreSQL)
4. Click **Import**
