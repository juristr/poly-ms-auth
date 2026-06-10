import Fastify from "fastify";
import sensible from "@fastify/sensible";
import jwt from "@fastify/jwt";
import closeWithGrace from "close-with-grace";
import "./types.js";
import healthRoutes from "./routes/health.js";
import authRoutes from "./routes/auth.js";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-poly-ms";
const PORT = Number(process.env.PORT) || 3001;

export async function buildApp() {
  const app = Fastify({ logger: true });

  await app.register(sensible);
  await app.register(jwt, { secret: JWT_SECRET });

  await app.register(healthRoutes);
  await app.register(authRoutes);

  return app;
}

async function start() {
  const app = await buildApp();

  closeWithGrace({ delay: 500 }, async ({ signal, err }) => {
    if (err) {
      app.log.error({ err }, "shutting down due to error");
    } else {
      app.log.info({ signal }, "shutting down gracefully");
    }
    await app.close();
  });

  try {
    await app.listen({ port: PORT, host: "0.0.0.0" });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();
