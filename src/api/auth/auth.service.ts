import { Elysia, t } from "elysia";
import prisma from "@/core/prisma";
import { reverseGeocodingAPI, getExpTimestamp } from "@/core/utils/helper";
import { jwt } from "@elysiajs/jwt";

const ACCESS_TOKEN_EXP = 5 * 60; // 5 minutes
const REFRESH_TOKEN_EXP = 7 * 86400; // 7 days
export const JWT_NAME = "jwt";
const JWT_SECRET = Bun.env.SECRET!;


export const jwtPlugin = jwt({
    name: JWT_NAME,
    secret: JWT_SECRET,
});

export async function issueTokens(userId: string, jwt: any, accessToken: any, refreshToken: any) {
  const accessJWT = await jwt.sign({
    sub: userId,
    exp: getExpTimestamp(ACCESS_TOKEN_EXP),
  });
  accessToken.set({
    value: accessJWT,
    httpOnly: true,
    maxAge: ACCESS_TOKEN_EXP,
    path: "/",
  });

  const refreshJWT = await jwt.sign({
    sub: userId,
    exp: getExpTimestamp(REFRESH_TOKEN_EXP),
  });
  refreshToken.set({
    value: refreshJWT,
    httpOnly: true,
    maxAge: REFRESH_TOKEN_EXP,
    path: "/",
  });

  await prisma.user.update({
    where: { id: userId },
    data: { refreshToken: refreshJWT },
  });

  return { accessJWT, refreshJWT };
}

export async function verifyTokenAndGetUser(token: string, jwt: any) {
  const payload = await jwt.verify(token);
  if (!payload) throw new Error("Invalid token");

  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
  });
  if (!user) throw new Error("User not found");

  return user;
}

export async function hashPassword(password: string) {
  return Bun.password.hash(password, { algorithm: "bcrypt", cost: 10 });
}

export async function verifyPassword(password: string, hash: string) {
  return Bun.password.verify(password, hash, "bcrypt");
}

// --- Auth Plugin ---
export const authPlugin = (app: Elysia) =>
  app.use(jwtPlugin).derive(async ({ jwt, cookie: { accessToken }, set }) => {
    if (!accessToken.value) {
      set.status = 401;
      throw new Error("Access token is missing");
    }
    const user = await verifyTokenAndGetUser(accessToken.value, jwt);
    return { user };
  });