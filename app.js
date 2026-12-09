const { createServer } = require("node:http");
const next = require("next");

const hostname = "0.0.0.0";
const port = Number.parseInt(process.env.PORT || "3000", 10);
const app = next({ dev: false });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    const server = createServer((request, response) => {
      handle(request, response);
    });

    server.on("error", (error) => {
      console.error("Next.js server failed to start:", error);
      process.exit(1);
    });

    server.listen(port, hostname, () => {
      console.log(`Next.js is listening on ${hostname}:${port}`);
    });
  })
  .catch((error) => {
    console.error("Next.js failed to prepare:", error);
    process.exit(1);
  });
