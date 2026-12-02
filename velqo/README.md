# swayosoo.com — k6 Load Test

## Prerequisites

- [k6 installed](https://k6.io/docs/getting-started/installation/)
- A copy of `.env.example` saved as `.env` with values filled in

## Run locally

```bash
# Export env vars (Linux / macOS)
export $(cat .env | xargs)

# Run the test
k6 run velqo/loadtest.js
```

## Run in CI

Set `TARGET_URL` as a CI secret/environment variable, then:

```bash
k6 run velqo/loadtest.js
```

## Thresholds

| Metric | Threshold |
|---|---|
| Error rate (`http_req_failed`) | < 1 % |
| p(95) response time | < 2 000 ms |
| p(99) response time | < 4 000 ms |

The run exits with a non-zero code if any threshold is breached, making it safe to gate a pipeline on.
