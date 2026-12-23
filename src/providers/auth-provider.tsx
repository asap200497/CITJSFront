// src/providers/auth-provider.ts
import { AuthBindings } from "@refinedev/core";
import { deleteCookie, setCookie, getCookie } from "cookies-next";

export const authProvider: AuthBindings = {
  login: async ({ username, password }) => {
    // Example: handle login logic here
    if (username === "admin" && password === "1234") {
      setCookie("session", "dummy-session-token");
      return {
        success: true,
        redirectTo: "/dashboard", // Optional
      };
    }

    return {
      success: false,
      error: {
        name: "Invalid credentials",
        message: "Wrong username or password",
      },
    };
  },

  logout: async () => {
    deleteCookie("session");

    return {
      success: true,
      redirectTo: "/", // ✅ Required for redirect to happen
    };
  },

  check: async () => {
    const session = getCookie("session");
    if (session) {
      return { authenticated: true };
    }
    return {
      authenticated: false,
      redirectTo: "/login",
    };
  },

  getIdentity: async () => {
    // Optional: fetch user details here
    return {
      id: "1",
      name: "Admin User",
    };
  },

  onError: async (error) => {
    console.error("Auth error:", error);
    return { error };
  },
};
