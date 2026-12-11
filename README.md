# Hello Again

Sign-up and login screens built with React, TypeScript, and Vite (migrated from the Workora Task 6 Expo starter kit). Emails and passwords are validated before saving, the password field includes an accessible Show/Hide toggle for screen readers, and accounts are stored as salted SHA-256 hashes rather than plain text.

## What it does

- **Sign up, log in, log out, and delete account** with email and password validation.
- **Pre-submit input checks** with inline error messages under each field (`Enter your email address`, email format check, password length between 8 and 64 characters, common-password list check, and email-name exclusion).
- **Accessible Show/Hide password toggle** (`aria-label="Show password"` / `"Hide password"`, `aria-pressed`, `aria-invalid`, `aria-describedby`, and `aria-live="polite"` error announcements).
- **Salted password hashing** using a 16-byte random salt and SHA-256 via the browser Web Crypto API.
- **Account-enumeration protection** by returning the same error message (`The email or the password is not right.`) for both an unknown email and an incorrect password.

## Running it

1. Install dependencies: `npm install`
2. Start the development server on port 3000: `npm run dev`
3. Build or type-check: `npm run build` and `npm run lint`

## How passwords are kept

When someone signs up, the app generates a unique 16-byte random salt (`crypto.getRandomValues`), computes a SHA-256 digest of `${salt}:${password}` using `crypto.subtle.digest`, and saves only `{ email, salt, hash, createdAt }` under the `hello-again.account` key in browser `localStorage` (with an in-memory fallback). The plaintext password is never stored or logged anywhere.

Each account gets its own random salt so two users with the same password produce completely different hashes, defending against precomputed rainbow-table lookups. During login, the app reads the saved account's salt, re-hashes the entered password with that salt, and compares the resulting hex digest and normalized email against the stored record.

In a production application, authentication would run on a backend server using a slow, memory-hard password hashing algorithm such as Argon2id or bcrypt (or a managed service like Firebase Authentication) rather than client-side SHA-256 in browser storage.