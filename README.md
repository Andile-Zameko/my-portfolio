# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Contact form email delivery

The contact form sends submissions through Formspree. Create a form in your
Formspree account, verify `zamekoandy@gmail.com` as the recipient, and copy the
form ID into a local `.env.local` file:

```env
VITE_FORMSPREE_FORM_ID=your_form_id
```

Restart the Vite development server after adding the ID. For deployment, add
the same variable to the hosting provider's environment settings. The
`.env.example` file shows the required variable name; do not commit `.env.local`.
