# i18n

```bash
npm install thunderlab/i18n i18next react-i18next
npx i18n
```

This will create the locales folder in ./i18n-locales

Then put there your translations in .js format

Then run again `npx i18n`, which will create an init.ts entry file and a locales.ts file
with all the locales found which you can later on import.

You can now import this as:

```typescript

import { initReactI18next } from './i18n-locales';
await initReactI18next('en');
```
