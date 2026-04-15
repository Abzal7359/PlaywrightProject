import { test as base } from "./pom-fixture";
import CommonUtils from "../Utils/common-utils";

export const test = base.extend({
    commonUtils: async ({}, use) => {
        await use(new CommonUtils());
    }
});