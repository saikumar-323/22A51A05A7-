import fetch from "node-fetch"; // make sure you ran: npm install node-fetch

const API_URL = "http://20.244.56.144/evaluation-service/logs";

// Your JWT access token
const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwZWRkaXNhaTQ2QGdtYWlsLmNvbSIsImV4cCI6MTc1NTY3NTIwMCwiaWF0IjoxNzU1Njc0MzAwLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMGY4ODJhOGItZGZjMy00OWZhLWIwNTUtNjc5MTA2YjQ1NzFkIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic2FpIGt1bWFyIiwic3ViIjoiNjA4NTg2MTAtMzM4Yi00YjNhLWI1YzAtMzM5YmRkMmVkNDk4In0sImVtYWlsIjoicGVkZGlzYWk0NkBnbWFpbC5jb20iLCJuYW1lIjoic2FpIGt1bWFyIiwicm9sbE5vIjoiMjJhNTFhMDVhNyIsImFjY2Vzc0NvZGUiOiJXcVV4VFgiLCJjbGllbnRJRCI6IjYwODU4NjEwLTMzOGItNGIzYS1iNWMwLTMzOWJkZDJlZDQ5OCIsImNsaWVudFNlY3JldCI6InZlYlhkWGdFSFlrUG5VdlIifQ.aOJtaiFc8JX2VgaDP6DlyRpfUtuehscXlb7mwKuGmI8"; // truncated for clarity

// Allowed values
const STACKS = ["backend", "frontend"];
const LEVELS = ["debug", "info", "warn", "error", "fatal"];
const BACKEND_PACKAGES = ["cache", "controller", "cron_job", "db", "domain", "handler", "repository", "route", "service"];
const FRONTEND_PACKAGES = ["api", "component", "hook", "page", "state", "style"];
const COMMON_PACKAGES = ["auth", "config", "middleware", "utils"];

function validateInputs(stack, level, pkg) {
    if (!STACKS.includes(stack)) throw new Error(`Invalid stack: ${stack}`);
    if (!LEVELS.includes(level)) throw new Error(`Invalid level: ${level}`);

    let validPackages = [...COMMON_PACKAGES];
    if (stack === "backend") validPackages.push(...BACKEND_PACKAGES);
    if (stack === "frontend") validPackages.push(...FRONTEND_PACKAGES);

    if (!validPackages.includes(pkg)) throw new Error(`Invalid package: ${pkg}`);
}

export async function Log(stack, level, pkg, message) {
    try {
        validateInputs(stack, level, pkg);

        const response = await fetch(API_URL, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "Authorization": `Bearer ${AUTH_TOKEN}`
            },
            body: JSON.stringify({ stack, level, package: pkg, message })
        });

        const data = await response.json();
        console.log("Log Response:", data);

        return data;
    } catch (error) {
        console.error("Logging Failed:", error.message);
        return { error: error.message };
    }
}

// Example usage
Log("backend", "error", "handler", "received string, expected bool");
Log("backend", "fatal", "db", "Critical database connection failure.");
