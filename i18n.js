"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.locales = void 0;
var i18next_config_1 = require("./i18next.config");
Object.defineProperty(exports, "locales", { enumerable: true, get: function () { return i18next_config_1.locales; } });
var i18next_1 = require("i18next");
var react_i18next_1 = require("react-i18next");
var en_1 = require("./en");
var es_1 = require("./es");
var resources = {
    en: {
        translation: en_1.default,
    },
    es: {
        translation: es_1.default,
    },
};
// Make sure the keys in resources match exactly the locales in the array
var resourceLocales = Object.keys(resources);
if (i18next_config_1.locales.length !== resourceLocales.length ||
    !i18next_config_1.locales.every(function (locale) { return resourceLocales.includes(locale); })) {
    throw new Error("Mismatch between defined locales and available resources.");
}
exports.default = (function (locale) {
    return (0, i18next_1.use)(react_i18next_1.initReactI18next).init({
        resources: resources,
        lng: locale,
        fallbackLng: "en", // Default locale
        interpolation: {
            escapeValue: false,
        },
    });
});
