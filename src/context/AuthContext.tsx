// Auth Context (đăng nhập/đăng xuất) – Bạn đã yêu cầu
// Tạo AuthContext quản lý user: { id, name, email } | null. Các component: LoginForm, UserProfile, Navbar (hiển thị tên user hoặc nút login). Bảo vệ route profile chỉ xem khi đã login.

import { createContext, useContext, useState } from "react"
import type { User, UserContextType, } from "../types/types"


const AuthContext = createContext<UserContextType | null>(null)
export default function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    )
}
export function useUser() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("Use the AuthProvider");
    return context;
}