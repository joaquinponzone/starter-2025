# Grow-Tracker App

Grow-Tracker is a Next.js-based web application that helps users manage and track their hydroponic growing spaces, cycles, and plants.

## Features

- User authentication
- Space and cycle management
- Plant tracking with detailed information
- Harvest recording and history
- Nutrient schedule management
- QR code generation for plants

## Tech Stack

- Next.js 13+ with App Router
- TypeScript
- Tailwind CSS for styling
- Shadcn UI components
- Drizzle ORM for database operations
- Server Actions for form submissions

## Getting Started

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/hydro-tracker-app.git
   cd hydro-tracker-app
   ```

2. Install dependencies:
   Using Bun:
   ```
   bun install
   ```
   Or using npm:
   ```
   npm install
   ```
3. Set up environment variables:
   Create a `.env` or `.env.local` file in the root directory and add the following:
   ```
   # Turso (preferred)
   TURSO_DATABASE_URL="libsql://<host>"
   TURSO_AUTH_TOKEN="<token>"
   
   # Backward-compatible env names
   DATABASE_URL="libsql://<host>"
   DATABASE_AUTH_TOKEN="<token>"
   NEXT_PUBLIC_URL=http://localhost:3000
   ```

4. Run the development server:
   Using Bun:
   ```
   bun run dev
   ```
   Or using npm:
   ```
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Notes:
- Drizzle CLI loads `.env` and `.env.local` automatically via `drizzle.config.ts` in this repo.
- If `db:generate` fails with missing `DATABASE_URL`, ensure `.env` or `.env.local` exists at project root.

## Project Structure

- `/src/app`: Next.js app router pages
- `/src/components`: Reusable React components
- `/src/server/db`: Database schema and migrations
- `/src/lib`: Utility functions and authentication logic

## Available Scripts

In the project directory, you can run:

- `npm run dev`: Runs the app in development mode
- `npm run build`: Builds the app for production
- `npm start`: Runs the built app in production mode
- `npm run lint`: Lints the codebase
- `npm run format`: Formats the codebase using Prettier
- `npm run db:generate`: Generates database migrations
- `npm run db:push`: Pushes schema changes to the database
- `npm run db:seed`: Seeds the database with initial data

## Deployment

The easiest way to deploy your Next.js app is to use the Vercel Platform from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
