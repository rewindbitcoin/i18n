#!/usr/bin/env node
import path from "path";
import fs from "fs";

import { spawn } from "child_process";
import { dirname } from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// Process command-line arguments
const args = process.argv.slice(2); // Remove the first two default arguments (node path and script path)

// Validate arguments
if (args.length > 1) {
  throw new Error("Only one argument is allowed.");
}
let srcDirectory = "";

if (args.length === 1) {
  srcDirectory = args[0];
  // Check if srcDirectory exists
  if (!fs.existsSync(srcDirectory)) {
    throw new Error(`The source directory "${srcDirectory}" does not exist.`);
  }
}
process.env.srcDirectory = srcDirectory;
//I use the import function so that the process.env is added sequentially before
//execution
import("./i18next.config.js").then(({ i18nDirectory, locales }) => {
  async function runI18nextParserAsync() {
    const configPath = path.join(__dirname, "i18next.config.js");
    const config = await import(configPath);
    console.log({ config });

    return new Promise((resolve, reject) => {
      const process = spawn("npx", ["i18next", "-c", `${configPath}`], {
        srcDirectory,
      });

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

  const importLocaleData = async (locale) => {
    const module = await import(path.join(i18nDirectory, `${locale}.js`));
    return module.default;
  };

  // Helper function to recursively collect keys from an object (including nested keys)
  const collectKeys = (obj, prefix = "") => {
    return Object.keys(obj).reduce((res, key) => {
      const value = obj[key];
      const fullPath = `${prefix}${key}`;
      if (typeof value === "object" && value !== null) {
        // TypeScript needs assurance that value is not an array or null
        res = res.concat(collectKeys(value, `${fullPath}.`));
      } else {
        res.push(fullPath);
      }
      return res;
    }, []);
  };

  // Function to load JSON files and compare keys
  const compareKeys = async () => {
    for (const locale of locales) {
      const filePath = path.join(i18nDirectory, `${locale}.keys.json`);
      try {
        const fileContents = fs.readFileSync(filePath, "utf8");
        const data = JSON.parse(fileContents);

        // Collect keys from the loaded JSON file
        const loadedKeys = collectKeys(data);

        const localeData = await importLocaleData(locale);
        const definedKeys = collectKeys(localeData);

        // Find missing and undefined keys
        const missingKeys = definedKeys.filter(
          (key) => !loadedKeys.includes(key)
        );
        const undefinedKeys = loadedKeys.filter(
          (key) => !definedKeys.includes(key)
        );

        if (undefinedKeys.length > 0) {
          console.log(`Needs translation for ${locale}:`, undefinedKeys);
        }
        if (missingKeys.length > 0) {
          console.log(`Translation not used for ${locale}:`, missingKeys);
        }
      } catch (error) {
        console.error(`Error reading or parsing ${filePath}:`, error);
      }
    }
  };

  // Check if the directory exists, create it if it doesn't

  if (!locales || locales.length === 0) {
    console.error(`There are no [LOCALE].js files in ${i18nDirectory}`);
  }
  // Using the async function
  else
    runI18nextParserAsync()
      .then(() => {
        console.log("i18next-parser completed successfully.");
        compareKeys().then(() => {
          //TODO now for each locale in locales unlink all files in i18nDirectory that end as any of the locale.keys.json

          for (const locale of locales) {
            const filePath = path.join(i18nDirectory, `${locale}.keys.json`);
            fs.unlinkSync(filePath);
            console.log(`Deleted tmp file: ${filePath}`);

            const localesExportPath = path.join(i18nDirectory, "locales.ts");
            let content = `export const locales = ${JSON.stringify(locales)};`;
            fs.writeFileSync(localesExportPath, content, "utf8");
            console.log(
              `init.ts file created with locales: ${locales.join(", ")}`
            );
            const localesInitPath = path.join(i18nDirectory, "init.ts");
            fs.writeFileSync(localesInitPath, content, "utf8");
            console.log(
              `init.ts file created with locales: ${locales.join(", ")}`
            );
            content = `
export const locales = ${JSON.stringify(locales)};
export type Locale = "en-US" | "es-ES";
import { Resource, use } from "i18next";
import { initReactI18next } from "react-i18next";

async function createResources() {
  const resources: Resource = {};
  for (const locale of locales) {
    // Dynamically import the translation module for each locale
    const translationModule = await import("./" + locale).then(
      (m) => m.default
    );
    resources[locale] = { translation: translationModule };
  }
  return resources;
}

export async function initI18n(locale: Locale) {
  const resources = await createResources();

  use(initReactI18next).init({
    resources,
    lng: locale,
    fallbackLng: "en", // Default locale

    interpolation: {
      escapeValue: false,
    },
  });
}
`;
            fs.writeFileSync(localesInitPath, content, "utf8");
            console.log(
              `init.ts and locales.ts files created with locales: ${locales.join(
                ", "
              )}`
            );
          }
        });
      })
      .catch((error) => {
        console.error("i18next-parser failed:", error);
      });
});
