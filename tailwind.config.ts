// Tailwind v4 uses CSS-first configuration. Keep this file only if you need JS-driven options.
// We keep darkMode class for Next themes, and content for editor tooling.
export default {
  darkMode: ["class"],
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  // Most theme tokens are now declared in CSS via @theme in globals.css
} as const;
