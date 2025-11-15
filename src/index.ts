import pc from "picocolors";
import app from './app'

const ELYSIA_VERSION = import.meta.require("elysia/package.json").version;
const startTime = performance.now();

app.listen(
    {
      port: process.env.PORT,
      hostname: process.env.HOSTNAME,
    },
    (server) => {
      const duration = performance.now() - startTime;
  
      console.log(
        `🦊 ${pc.green(`${pc.bold("Elysia")} v${ELYSIA_VERSION}`)} ${pc.gray(
          "started in"
        )} ${pc.bold(duration.toFixed(2))} ms\n`
      );
      console.log(
        `${pc.green(" ➜ ")} ${pc.bold("Server")}:   ${pc.cyan(
          String(server.url)
        )}`
      );
      console.log(
        `${pc.green(" ➜ ")} ${pc.bold("Database")}: ${pc.cyan(
          process.env.DATABASE_URL
        )}`,
        "\n"
      );
    }
  );
  
  console.log(
    `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
  );
  
