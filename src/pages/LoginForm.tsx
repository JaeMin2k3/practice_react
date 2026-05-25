import { useState } from "react";
import { useUser } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
    // 1. Lấy hàm setUser từ Context để dùng khi đăng nhập thành công
    const { setUser } = useUser();
    const navigate = useNavigate();
    // 2. Tạo State cục bộ (Local State) để lưu giá trị người dùng đang gõ
    const [nameInput, setNameInput] = useState("");
    const [emailInput, setEmailInput] = useState("");

    // 3. Hàm xử lý khi bấm nút Login
    function handleLogin() {
        // Kiểm tra xem đã nhập đủ chưa (Tùy chọn)
        if (!nameInput || !emailInput) {
            alert("Vui lòng nhập đủ thông tin!");
            return;
        }

        // Cập nhật thông tin vào Context (đăng nhập thành công)
        // Lưu ý: Cấu trúc object này phải khớp với type User ở bước trước
        setUser({

            user: nameInput,
            email: emailInput
        });
        navigate("/profile");
    }

    return (
        // Nên bọc trong thẻ form hoặc một div
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '200px' }}>
            <input
                type="text"
                placeholder="Tên người dùng"
                value={nameInput} // Liên kết ô input với state nameInput
                // Lấy giá trị mỗi khi người dùng gõ và cập nhật vào state
                onChange={(e) => setNameInput(e.target.value)}
            />

            <input
                type="email"
                placeholder="Email"
                value={emailInput} // Liên kết ô input với state emailInput
                // Lấy giá trị mỗi khi người dùng gõ và cập nhật vào state
                onChange={(e) => setEmailInput(e.target.value)}
            />

            {/* Gọi hàm handleLogin khi bấm nút */}
            <button onClick={handleLogin}>Login</button>
        </div>
    )
}