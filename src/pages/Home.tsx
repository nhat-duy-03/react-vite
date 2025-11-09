// src/pages/Home.tsx
import { Link } from "react-router-dom";
import { useAppContext } from "../contexts/AppContext";
import Button from "../components/Button";

export default function Home() {
  const { theme, toggleTheme, userCount } = useAppContext();

  return (
    <div
      className={`min-h-screen p-8 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">React Vite TS App</h1>
        <Button onClick={toggleTheme} variant="secondary">
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </Button>
      </header>

      <div className="text-center ">
        <p className="text-xl mb-4">Số users đã load: {userCount}</p>
        <Link
          to="/users"
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700"
        >
          Go to Users Page
        </Link>
        <Link
          to="/about"
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 "
        >
          Go to About
        </Link>
      </div>
    </div>
  );
}
