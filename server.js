const http = require("http");

const startedAt = new Date().toISOString();

http
  .createServer((req, res) => {
    const requestStartedAt = process.hrtime.bigint();

    res.writeHead(200, {
      "content-type": "application/json",
      "cache-control": "no-store"
    });

    const elapsedMs = Number(process.hrtime.bigint() - requestStartedAt) / 1_000_000;
    res.end(
      JSON.stringify({
        ok: true,
        name: "render-singapore-speed-test",
        intendedRegion: "singapore",
        method: req.method,
        path: req.url,
        startedAt,
        time: new Date().toISOString(),
        serverWorkMs: Number(elapsedMs.toFixed(3))
      })
    );
  })
  .listen(process.env.PORT || 3000, "0.0.0.0", () => {
    console.log(`Speed test server listening on port ${process.env.PORT || 3000}`);
  });
