# vue-todo-app

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Start app

npm run dev
npm run dev -- --port 5173 --strictPort

## Cypress

npm install -D cypress
npx cypress open

### or e2e
npm run test:e2e:open
### headless
npm run test:e2e

### component test
npx cypress open --component

### Troubleshooting for CA-file (especially for VPN on corporate computer)

If there are problems to download dependencies you can either export your root cert and do this:

npm config set cafile "/c/path/to/root.cer"
npm install -D cypress --verbose --foreground-scripts

Another workaround is to set this property:

`export NODE_USE_SYSTEM_CA=1`

If if works It can be added to either path or bashrc:

`vi ~/.bashrc
export NODE_USE_SYSTEM_CA=1`

#### or

set it in path

#### Other good commands for troubleshooting:
npm ping
npm config get registry
npm view cypress version

#### .

Add `/// <reference types="cypress" />` to the top of `cypress/config.ts` or have a `cypress/tsconfig.ts` file with content: 
`{"compilerOptions":{"target":"ES2022","lib":["ES2022","DOM"],    "types":["cypress","node"],"strict":true,"noEmit": true},"include":["**/*.ts"]}`

