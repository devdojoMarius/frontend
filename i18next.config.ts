import { defineConfig } from 'i18next-cli';

export default defineConfig({
  locales: ['en', 'de'],
  extract: {
    input: 'ts,tsx',
    output: 'public/locales/{{language}}/{{namespace}}.json',
    ignore: ['node_modules/**'],
    indentation: 2, // Indentation of the catalog files
    sort: true, // Whether or not to sort the catalog
  },
});
