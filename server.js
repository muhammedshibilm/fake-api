const http = require("http");
const { URL } = require("url");

const port = Number(process.env.PORT || 8080);

const users = [
  { id: 1, name: "Ava Carter", email: "ava@example.com", role: "admin" },
  { id: 2, name: "Leo Martin", email: "leo@example.com", role: "editor" },
  { id: 3, name: "Mia Patel", email: "mia@example.com", role: "viewer" }
];

const posts = [
  {
    id: 1,
    userId: 1,
    title: "Welcome to the fake API",
    body: "Use these endpoints for quick frontend demos."
  },
  {
    id: 2,
    userId: 2,
    title: "Deploying on DigitalOcean",
    body: "This app listens on the PORT environment variable."
  }
];

const products = [
  { id: 1, name: "Starter Plan", price: 9, inStock: true },
  { id: 2, name: "Growth Plan", price: 29, inStock: true },
  { id: 3, name: "Enterprise Plan", price: 99, inStock: false }
];

const routes = {
  "/": {
    name: "Fake API",
    status: "ok",
    endpoints: ["/health", "/api/users", "/api/posts", "/api/products"]
  },
  "/health": { status: "ok" },
  "/api/users": users,
  "/api/posts": posts,
  "/api/products": products
};

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  response.end(JSON.stringify(data, null, 2));
}

const server = http.createServer((request, response) => {
  if (request.method === "OPTIONS") {
    response.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    response.end();
    return;
  }

  if (request.method !== "GET") {
    sendJson(response, 405, { error: "Method not allowed" });
    return;
  }

  const { pathname } = new URL(request.url, `http://${request.headers.host}`);
  const data = routes[pathname];

  if (!data) {
    sendJson(response, 404, {
      error: "Not found",
      endpoints: routes["/"].endpoints
    });
    return;
  }

  sendJson(response, 200, data);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Fake API running on port ${port}`);
});
