# React Practice Studio

A responsive React learning project that brings together reusable UI examples,
client-side routing, form handling, validation, and product API workflows in one
small application.

## What’s inside

- **Responsive interface** with Bootstrap and a custom theme for navigation,
  forms, product tables, and mobile layouts.
- **React Router pages** for data binding, category search, product views, and
  form examples.
- **Form examples** covering controlled inputs, uncontrolled inputs, and
  Formik forms with Yup validation.
- **Product workflows** for listing, viewing, adding, and deleting products
  through a configurable API.
- **Lazy-loaded pages** using React’s `lazy` and `Suspense`.
- **Live offer demo** with an opt-in price update.

## Tech stack

| Technology | Use |
| --- | --- |
| React | UI components and state |
| Vite | Local development and production builds |
| React Router | Client-side navigation |
| Bootstrap | Responsive layout and base components |
| Formik + Yup | Form state and validation |
| Axios | Product API requests |

## Get started

You’ll need Node.js and npm installed. From the project directory, run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Pages

| Path | Page |
| --- | --- |
| `/` | Data binding demo (default page) |
| `/databinding` | Data binding demo |
| `/products` | Search and filter the sample product list by category |
| `/product` | Product list from the API |
| `/product-list` | Product list from the API |
| `/product-view/:id` | Product details |
| `/controlled` | Controlled form example |
| `/uncontrolled` | Uncontrolled form example |
| `/formik` | Formik product form with validation |
| `/offer` | Live offer price demo |

## Product API configuration

The API-backed product list, delete action, and Formik save form expect a
backend that provides:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/ProductApi/getall` | Load products |
| `POST` | `/ProductApi/add` | Add a product |
| `DELETE` | `/ProductApi/delete/:id` | Delete a product |

Set `VITE_API_BASE_URL` to your backend’s origin in a `.env.local` file in the
project root. For example:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Use the origin and port for your own backend. The backend must allow requests
from the Vite development origin. Without this setting, API-backed pages show a
configuration error; the local form and sample-data demos can still be
explored. Restart Vite after changing `.env.local`.

## Useful commands

```sh
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
```

## Project structure

```text
myapp/
├── public/                 # Static assets
├── src/
│   ├── component/          # Pages and UI components
│   ├── helpers/            # Shared configuration
│   └── utility/            # Product API, sample data, and validation
├── App.jsx                 # App entry component
├── main.jsx                # React bootstrap and global styles
└── index.html              # HTML entry point
```
