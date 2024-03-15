"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var fs_1 = require("fs");
var path_1 = require("path");
var i18next_config_1 = require("./i18next.config");
var importLocaleData = function (locale) { return __awaiter(void 0, void 0, void 0, function () {
    var module;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, Promise.resolve("".concat("./".concat(locale, ".js"))).then(function (s) { return require(s); })];
            case 1:
                module = _a.sent();
                return [2 /*return*/, module.default];
        }
    });
}); };
// Helper function to recursively collect keys from an object (including nested keys)
var collectKeys = function (obj, prefix) {
    if (prefix === void 0) { prefix = ""; }
    return Object.keys(obj).reduce(function (res, key) {
        var value = obj[key];
        var fullPath = "".concat(prefix).concat(key);
        if (typeof value === "object" && value !== null) {
            // TypeScript needs assurance that value is not an array or null
            res = res.concat(collectKeys(value, "".concat(fullPath, ".")));
        }
        else {
            res.push(fullPath);
        }
        return res;
    }, []);
};
// Function to load JSON files and compare keys
var compareKeys = function (specificLocale) { return __awaiter(void 0, void 0, void 0, function () {
    var localesToCheck, _loop_1, _i, localesToCheck_1, locale;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                localesToCheck = specificLocale ? [specificLocale] : i18next_config_1.locales;
                _loop_1 = function (locale) {
                    var filePath, fileContents, data, loadedKeys_1, localeData, definedKeys_1, missingKeys, undefinedKeys, error_1;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                filePath = path_1.default.join("app", "i18n", "".concat(locale, ".keys.json"));
                                _b.label = 1;
                            case 1:
                                _b.trys.push([1, 3, , 4]);
                                fileContents = fs_1.default.readFileSync(filePath, "utf8");
                                data = JSON.parse(fileContents);
                                loadedKeys_1 = collectKeys(data);
                                return [4 /*yield*/, importLocaleData(locale)];
                            case 2:
                                localeData = _b.sent();
                                definedKeys_1 = collectKeys(localeData);
                                missingKeys = definedKeys_1.filter(function (key) { return !loadedKeys_1.includes(key); });
                                undefinedKeys = loadedKeys_1.filter(function (key) { return !definedKeys_1.includes(key); });
                                if (undefinedKeys.length > 0) {
                                    console.log("Needs translation for ".concat(locale, ":"), undefinedKeys);
                                }
                                if (missingKeys.length > 0) {
                                    console.log("Translation not used for ".concat(locale, ":"), missingKeys);
                                }
                                return [3 /*break*/, 4];
                            case 3:
                                error_1 = _b.sent();
                                console.error("Error reading or parsing ".concat(filePath, ":"), error_1);
                                return [3 /*break*/, 4];
                            case 4: return [2 /*return*/];
                        }
                    });
                };
                _i = 0, localesToCheck_1 = localesToCheck;
                _a.label = 1;
            case 1:
                if (!(_i < localesToCheck_1.length)) return [3 /*break*/, 4];
                locale = localesToCheck_1[_i];
                return [5 /*yield**/, _loop_1(locale)];
            case 2:
                _a.sent();
                _a.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/];
        }
    });
}); };
// Get locale from command-line arguments
var specificLocale = process.argv[2];
// Call compareKeys with the specificLocale if it's provided and part of the known locales
if (specificLocale && i18next_config_1.locales.includes(specificLocale)) {
    compareKeys(specificLocale);
}
else {
    compareKeys();
}
