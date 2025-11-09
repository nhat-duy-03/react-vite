// src/contexts/AppContext.tsx
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface AppContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
  globalSearch: string;
  setGlobalSearch: (query: string) => void;
  userCount: number;
  setUserCount: (value: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark" ? "dark" : "light";
  });
  const [globalSearch, setGlobalSearch] = useState("");
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);
  
  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        globalSearch,
        setGlobalSearch,
        userCount,
        setUserCount, // ✅ Truyền vào context
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext phải dùng trong AppProvider");
  return context;
}
