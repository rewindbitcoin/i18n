#!/usr/bin/env node
const path = require("path");

const { spawn } = require("child_process");

function runI18nextParserAsync() {
  const configPath = path.join(__dirname, "i18next.config.ts");

  return new Promise((resolve, reject) => {
    const process = spawn("npx", ["i18next", "-c", `${configPath}`]);

    process.stdout.on("data", (data) => {
      console.log(`stdout: ${data}`);
    });

    process.stderr.on("data", (data) => {
      console.error(`stderr: ${data}`);
    });

    process.on("close", (code) => {
      console.log(`i18next-parser process exited with code ${code}`);
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`i18next-parser process exited with code ${code}`));
      }
    });
  });
}

// Using the async function
runI18nextParserAsync()
  .then(() => {
    console.log("i18next-parser completed successfully.");
    // Continue with your logic here
  })
  .catch((error) => {
    console.error("i18next-parser failed:", error);
  });
