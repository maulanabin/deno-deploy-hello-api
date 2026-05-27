// main.js
// Simple JavaScript API for Deno Deploy

Deno.serve((req) => {
  const url = new URL(req.url);

  // Homepage
  if (url.pathname === "/" && req.method === "GET") {
    return new Response(
      `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Deno Deploy Hello API</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 760px;
      margin: 0 auto;
      padding: 40px 20px;
      line-height: 1.6;
      background: #f7f7f8;
      color: #222;
    }
    .card {
      background: white;
      padding: 28px;
      border-radius: 14px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.08);
    }
    code {
      background: #eee;
      padding: 3px 6px;
      border-radius: 6px;
    }
    a {
      color: #2563eb;
      text-decoration: none;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Deno Deploy Hello API</h1>
    <p>Project ini sudah siap di-deploy ke Deno Deploy melalui GitHub.</p>

    <h2>Endpoint</h2>
    <ul>
      <li><a href="/api/hello">/api/hello</a></li>
      <li><a href="/api/status">/api/status</a></li>
      <li><a href="/api/time">/api/time</a></li>
    </ul>

    <h2>Jalankan Lokal</h2>
    <p>Gunakan perintah:</p>
    <p><code>deno run --allow-net main.js</code></p>
  </div>
</body>
</html>
      `,
      {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
        },
      },
    );
  }

  // Hello API
  if (url.pathname === "/api/hello" && req.method === "GET") {
    return jsonResponse({
      message: "Hello, DomaiNesians!",
      status: "ok",
    });
  }

  // Status API
  if (url.pathname === "/api/status" && req.method === "GET") {
    return jsonResponse({
      app: "Deno Deploy Hello API",
      status: "running",
      runtime: "Deno",
    });
  }

  // Time API
  if (url.pathname === "/api/time" && req.method === "GET") {
    return jsonResponse({
      timezone: "UTC",
      now: new Date().toISOString(),
    });
  }

  // 404 response
  return jsonResponse(
    {
      message: "Route not found",
      status: "error",
      path: url.pathname,
    },
    404,
  );
});

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
