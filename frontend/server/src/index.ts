import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const deployments = [
  {
    id: 1,
    version: "v2.1.0",
    environment: "Production",
    commit: "a91f4de",
    author: "Alasdair",
    duration: "2m 31s",
    status: "Healthy",
    deployedAt: "Today 14:25",
  },
  {
    id: 2,
    version: "v2.0.9",
    environment: "Production",
    commit: "b83ce12",
    author: "Alasdair",
    duration: "2m 12s",
    status: "Healthy",
    deployedAt: "Yesterday",
  },
  {
    id: 3,
    version: "v2.0.8",
    environment: "Staging",
    commit: "d77ba81",
    author: "Alasdair",
    duration: "1m 59s",
    status: "Running",
    deployedAt: "2 days ago",
  },
  {
    id: 4,
    version: "v2.0.7",
    environment: "Development",
    commit: "e19ab72",
    author: "Alasdair",
    duration: "1m 44s",
    status: "Warning",
    deployedAt: "3 days ago",
  },
];

const logs = [
  {
    id: 1,
    timestamp: "2026-07-27 10:42:11",
    level: "INFO",
    service: "API Gateway",
    message: "GET /api/dashboard completed with status 200",
  },
  {
    id: 2,
    timestamp: "2026-07-27 10:41:52",
    level: "WARNING",
    service: "Lambda",
    message: "Execution duration exceeded warning threshold",
  },
  {
    id: 3,
    timestamp: "2026-07-27 10:40:39",
    level: "ERROR",
    service: "DynamoDB",
    message: "Request throttled due to capacity limit",
  },
  {
    id: 4,
    timestamp: "2026-07-27 10:39:18",
    level: "INFO",
    service: "CloudFront",
    message: "Cache invalidation completed successfully",
  },
];

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    service: "cloudops-api",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/deployments", (_request, response) => {
  response.json(deployments);
});

app.get("/api/logs", (_request, response) => {
  response.json(logs);
});

app.get("/api/dashboard", (_request, response) => {
  response.json({
    deployments: 124,
    successRate: "99.4%",
    averageBuild: "2m 11s",
    commits: 845,
    cpu: 42,
    memory: 68,
    latency: "123ms",
    alerts: 2,
  });
});

app.listen(PORT, () => {
  console.log(`CloudOps API running on http://localhost:${PORT}`);
});