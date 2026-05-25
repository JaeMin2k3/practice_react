import { createContext, useContext, useState } from "react";
import type { Theme, ThemeContextType } from "../types/types";
const themeContext = createContext<ThemeContextType | null>(null)
export default function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>('light');
    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    }
    return (
        <themeContext.Provider value={{ theme, setTheme1: toggleTheme }}>
            {children}
        </themeContext.Provider>
    )
}

export function useTheme() {
    const ctx = useContext(themeContext);
    if (!ctx) return console.log("error");
    return ctx
}