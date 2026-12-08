import http from "node:http";
import { health } from "./routes/health.js";
import { securityHeaders } from "./middleware/security.js";

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  securityHeaders(res);
  if (req.url === "/api/health") return health(req, res);
  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ error: "not found" }));
});

server.listen(PORT, () => {
  console.log(`server on http://localhost:${PORT}`);
});
