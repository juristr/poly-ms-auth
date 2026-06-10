import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { findByEmail, findById, toPublic } from "../data/users.js";
import type { AuthJwtPayload } from "../types.js";

interface LoginBody {
  email?: string;
  password?: string;
}

export default async function authRoutes(app: FastifyInstance) {
  app.post<{ Body: LoginBody }>("/login", async (request, reply) => {
    const { email, password } = request.body ?? {};
    const user = email ? findByEmail(email) : undefined;

    if (!user || user.password !== password) {
      return reply.code(401).send({ error: "invalid credentials" });
    }

    const token = app.jwt.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
      },
    };
  });

  app.get("/verify", async (request, reply) => {
    try {
      const payload = await request.jwtVerify<AuthJwtPayload>();
      const user = findById(payload.sub);
      if (!user) {
        return reply.code(401).send({ valid: false });
      }
      return {
        valid: true,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          name: user.name,
        },
      };
    } catch {
      return reply.code(401).send({ valid: false });
    }
  });

  app.get("/me", async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const payload = await request.jwtVerify<AuthJwtPayload>();
      const user = findById(payload.sub);
      if (!user) {
        return reply.code(401).send({ error: "unauthorized" });
      }
      return toPublic(user);
    } catch {
      return reply.code(401).send({ error: "unauthorized" });
    }
  });
}
