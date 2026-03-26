# Blog Frontend

A modern, responsive blog application frontend built with React, Vite, and Tailwind CSS.

## Features

- **Blog Listing**: View a list of all blogs.
- **Create Blog**: Authenticated users can create new blog posts.
- **User Authentication**: Secure Login and Registration functionality using JWT.
- **Responsive Design**: Built with Tailwind CSS for a seamless experience across devices.
- **Smooth Navigation**: High-performance routing with React Router and a custom loading progress bar.

## Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vite.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Routing**: [React Router 7](https://reactrouter.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/arpondark/blog-frontend.git
   cd blog-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Configuration

The application uses a Vite proxy to communicate with the backend API. By default, it expects the backend to be running at `http://localhost:8080`.

To change the backend URL, update the `proxy` settings in [vite.config.ts](vite.config.ts):

```typescript
server: {
  proxy: {
    '/api': {
      target: 'your-backend-url',
      // ...
    },
  },
},
```

## Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run preview`: Previews the production build locally.

## Project Structure

- [src/api/](src/api/): API client configuration and authentication helpers.
- [src/components/](src/components/): Reusable UI components.
- [src/pages/](src/pages/): Main page components (Blogs, Create, Login, Register).
- [src/types/](src/types/): TypeScript interface and type definitions.
