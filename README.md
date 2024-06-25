# Work in progress IPD v3

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default {
  // other rules...
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
  },
};
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list

## Configuring Environmental Variables

1. Create a .env file in the root of your project
2. Copy the variables from .env.sample into your new .env file
3. VITE_MAPBOX_TOKEN - create or access your account on https://account.mapbox.com/, and copy your default public token into your .env file
4. VITE_CENSUS_API_KEY - request an api key here: https://api.census.gov/data/key_signup.html. Copy the token you receive in your email into your .env file

&emsp;&emsp;The .env file is gitignored, do not remove it from .gitignore so as not to accidentally commit your keys.
Additionally, do not place your keys in .env.sample which is only there to show you the names of the variables you need.
