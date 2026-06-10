import type { Role } from "./data/users.js";

// JWT payload shape issued by this service.
export interface AuthJwtPayload {
  sub: string;
  email: string;
  role: Role;
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: AuthJwtPayload;
    user: AuthJwtPayload;
  }
}
