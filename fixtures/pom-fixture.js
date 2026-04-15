// fixtures.js
import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { PimPage } from "../pages/PimPage";

export const test = base.extend({
  // ── Test-scoped fixture 1 ─────────────────────────────
  fixture1: async ({}, use) => {
    const fixture1 = "I am fixture1";
    console.log("before fixture1");
    await use(fixture1);
    console.log("after fixture1");
  },

  // ── Test-scoped fixture 2 ─────────────────────────────
  fixture2: async ({}, use) => {
    const fixture2 = "I am fixture2";
    console.log("before fixture2");
    await use(fixture2);
    console.log("after fixture2");
  },
  loginPage: async ({page}, use) => {
    await use(new LoginPage(page));
  },
  pimPage: async ({page}, use) => {
    await use(new PimPage(page));
  },

  // ── Worker-scoped fixture ─────────────────────────────
  fixture3: [
    async ({}, use) => {
      const fixture3 = "I am fixture3 (worker scope)";
      console.log("before fixture3 (worker scope)");
      await use(fixture3);
      console.log("after fixture3 (worker scope)");
    },
    { scope: "worker" },
  ],
});

