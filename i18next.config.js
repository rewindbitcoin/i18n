import fs from "fs";
import path from "path";

// Function to read filenames in a directory and filter them by pattern synchronously
function readLocaleFilenamesSync(directory) {
  try {
    const files = fs.readdirSync(directory);
    // Filter files to match only .js files and remove the extension
    const locales = files
      .filter((file) => file.endsWith(".js"))
      .map((file) => path.basename(file, ".js"));
    return locales;
  } catch (error) {
    console.error("Error reading locale filenames:", error);
    return [];
  }
}

// Assuming this file is located at the root of your project
// Adjust the path to your i18n directory accordingly
const cwd = process.cwd();
const i18nDirectory = path.join(cwd, "i18n-test");

// Use the synchronous function to set locales
const locales = readLocaleFilenamesSync(i18nDirectory);
export { locales };

export default {
  lexers: {
    mjs: ["JavascriptLexer"],
    js: ["JavascriptLexer"],
    ts: ["JavascriptLexer"],
    jsx: ["JsxLexer"],
    tsx: ["JsxLexer"],
  },
  locales,
  //relative to process.cwd()
  //output: "i18n/$LOCALE.keys.json",
  output: path.join(process.cwd(), "i18n-test", "$LOCALE.keys.json"),
  //relative to this file
  //input: "../**/*.{ts,tsx}",
  input: path.join(process.cwd(), "**", "*.{ts,tsx}"),
};
