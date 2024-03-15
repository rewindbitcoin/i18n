import fs from "fs";
import path from "path";

const I18NDIR = "i18n-locales";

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
export const i18nDirectory = path.join(cwd, srcDirectory, I18NDIR);
if (!fs.existsSync(i18nDirectory)) {
  // Recursive option ensures that all directories are created along the path if they don't exist
  fs.mkdirSync(i18nDirectory, { recursive: true });
  console.log(`Directory ${i18nDirectory} was created.`);
  console.log(
    `Now you need to add [LOCALE].js files there with translations and run this command again.`,
  );
}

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
  output: path.join(process.cwd(), I18NDIR, "$LOCALE.keys.json"),
  //relative to this file
  //input: "../**/*.{ts,tsx}",
  input: [
    path.join(process.cwd(), "**", "*.{ts,tsx}"),
    "!" + path.join(process.cwd(), "node_modules", "**"),
  ],
};
