import { Elysia, t } from "elysia";
import prisma from "@/core/prisma";
import {
  issueTokens,
  verifyPassword,
  hashPassword,
  verifyTokenAndGetUser,
  jwtPlugin,
} from "./auth.service";

import { authPlugin } from "./auth.service";
import { jwt } from "@elysiajs/jwt";

export default (app: Elysia) =>
  app.group("/auth", (app) =>
    
    app
      .get("/tes-public", ({ user }) => {
        return {
          message: "Public route",
          user,
        };
      })
      // -------------------------
      // SIGN UP
      // -------------------------
      .post(
        "/sign-up",
        async ({ body }) => {
          const exists = await prisma.user.findUnique({
            where: { email: body.email },
          });

          if (exists) throw new Error("Email already registered");

          const hashed = await hashPassword(body.password);

          const user = await prisma.user.create({
            data: {
              name: body.name,
              email: body.email,
              password: hashed,
            },
          });

          return { message: "User registered", user };
        },
        {
          body: t.Object({
            name: t.String(),
            email: t.String({ format: "email" }),
            password: t.String({ minLength: 6 }),
          }),
        }
      )

      // -------------------------
      // SIGN IN
      // -------------------------
      .use(jwtPlugin)
      .post(
        "/sign-in",
        async ({ body, jwt, cookie: { accessToken, refreshToken } }) => {
          const user = await prisma.user.findUnique({
            where: { email: body.email },
          });

          if (!user) throw new Error("Email or password incorrect");

          const valid = await verifyPassword(body.password, user.password);
          if (!valid) throw new Error("Email or password incorrect");

          const tokens = await issueTokens(
            String(user.id),
            jwt,
            accessToken,
            refreshToken
          );

          return {
            message: "Login successful",
            ...tokens,
          };
        },
        {
          body: t.Object({
            email: t.String({ format: "email" }),
            password: t.String(),
          }),
        }
      )

      // -------------------------
      // LOGOUT (protected)
      // -------------------------
      .use(authPlugin)
      .post("/logout", async ({ cookie: { accessToken, refreshToken }, user }) => {
        // Clear cookies
        accessToken.remove();
        refreshToken.remove();

        // Clear refresh token in DB
        await prisma.user.update({
          where: { id: user.id },
          data: { refreshToken: null },
        });

        return { message: "Logged out" };
      })

      // -------------------------
      // TOKEN REFRESH
      // -------------------------
      .use(jwtPlugin)
      .post("/refresh", async ({ jwt, cookie: { refreshToken, accessToken } }) => {
        if (!refreshToken.value) throw new Error("Refresh token missing");

        const payload = await jwt.verify(refreshToken.value);
        if (!payload) throw new Error("Invalid refresh token");

        const user = await prisma.user.findUnique({
          where: { id: payload.sub },
        });

        if (!user) throw new Error("User not found");
        if (user.refreshToken !== refreshToken.value)
          throw new Error("Refresh token mismatch");

        // Issue new tokens
        const tokens = await issueTokens(
            String(user.id),
            jwt,
            accessToken,
            refreshToken
        );

        return {
          message: "Token refreshed",
          ...tokens,
        };
      })

      // -------------------------
      // TEST (protected)
      // -------------------------
      .use(authPlugin)
      .get("/tes-private", ({ user }) => {
        return {
          message: "You are authenticated",
          user,
        };
      })
  );
