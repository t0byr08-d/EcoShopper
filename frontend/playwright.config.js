import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.BASE_URL || "http://127.0.0.1:5173";

export default defineConfig({
    testDir: "./tests",

    // output to console, make a website report & output to a .csv file
    reporter: [
        ["list"],
        ["html", { open: "never" }],
        ["./csv-reporter.js"]
    ],

    // settings shared by tests
    use: {
        baseURL,
        ...devices["Desktop Chrome"],
        trace: "retain-on-failure"
    },

    // start react development server automatically for tests
    webServer: process.env.BASE_URL ? undefined : {
        command: "npm run dev -- --host 127.0.0.1",
        url: "http://127.0.0.1:5173",
        reuseExistingServer: !process.env.CI,
        timeout: 120000
    }
});