# user-login-form

## Northstar — React Login Demo

A responsive client-side login-form demonstration built with Vite, React, and TypeScript. A valid form submission displays a separate User page with the entered email; signing out returns to the form.

> **Demo only:** This project does not provide real authentication, verify credentials, create accounts, contact a backend, or persist user data. Any syntactically valid email and any non-empty password pass the demo form. Do not enter real or sensitive credentials.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and locally preview a production build:

```bash
npm run build
npm run preview
```

## Structure

```text
src/
  components/
    LoginForm.tsx   Accessible login form and client-side validation
    UserPage.tsx    Signed-in demo view and sign-out action
  App.tsx           Chooses the login or User view using in-memory state
  main.tsx          React entry point
  styles.css        Responsive theme, layout, and component styling
index.html
vite.config.ts
```

## Validation and flow

- Both fields are required; the email is checked for a basic `name@example.com` format.
- Errors are shown inline, announced with `role="alert"`, and associated with their fields using `aria-describedby` and `aria-invalid`.
- Submitting valid values switches to the User page. Sign out clears the in-memory signed-in state and returns to the login form.
- No password or email is saved to browser storage or sent anywhere.

## Code analysis

Use the TypeScript/Vite production build as the quick type-check and compilation check:

```bash
npm run build
```

The UI is split into focused components: form validation and input state live in `LoginForm`, the welcome/sign-out view lives in `UserPage`, and `App` owns the temporary view state.
