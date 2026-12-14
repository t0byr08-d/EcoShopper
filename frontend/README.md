To run this you will need
- Node.js (and npm)
- Python

1. Download the website project
2. Open the project in an IDE of your choice (IntelliJ or Visual Studio Code is what I used making this.)
3. Open a terminal
4. cd into frontend (`cd frontend`)
5. Run `npm install`
6. Run `npm run dev`
7. Open the local address (usually http://localhost:5173)

The data used is exemplar and just there to show how different things will appear in the catalogue, and orders are saved in localstorage.

The list of products is in /src/pages/Products.jsx.
When adding a new image for a product, the images are generally placed in /src/assets

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
