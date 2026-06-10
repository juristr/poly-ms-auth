export type Role = "customer" | "admin";

export interface User {
  id: string;
  email: string;
  password: string;
  role: Role;
  name: string;
}

export type PublicUser = Omit<User, "password">;

export const users: User[] = [
  {
    id: "u_cust",
    email: "customer@poly.shop",
    password: "password",
    role: "customer",
    name: "Casey Customer",
  },
  {
    id: "u_admin",
    email: "admin@poly.shop",
    password: "password",
    role: "admin",
    name: "Adele Admin",
  },
];

export function findByEmail(email: string): User | undefined {
  return users.find((u) => u.email === email);
}

export function findById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function toPublic(user: User): PublicUser {
  const { password, ...rest } = user;
  return rest;
}
