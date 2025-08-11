import "./App.css";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-black dark:bg-primary dark:text-white font-sans">
      {/* Header */}
      <header className="w-full flex justify-between p-6">
        <h1 className="text-2xl font-bold motion-opacity-in-0 motion-opacity-in-100 motion-duration-500">
          My Portfolio
        </h1>
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="border rounded px-3 py-1 motion-opacity-in-0 motion-opacity-in-100 motion-duration-500"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-4xl font-bold mb-4 motion-slide-up motion-duration-500">
          Hello, I'm <span className="text-blue-500">Your Name</span>
        </h2>
        <p className="max-w-lg motion-slide-up motion-delay-200 motion-duration-500">
          I’m a developer who loves building beautiful, minimal, and fast
          websites.
        </p>
      </main>

      {/* Footer */}
      <footer className="p-4 text-sm opacity-70">
        © {new Date().getFullYear()} Your Name
      </footer>
    </div>
  );
}
