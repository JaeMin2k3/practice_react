import { useState } from "react";

export default function UserForm() {
    const [user, setUser] = useState({
        name: "",
        age: 0,
        email: ""
    });

    // Cập nhật state mỗi khi người dùng gõ
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setUser(prev => ({
            ...prev,
            [name]: name === "age" ? Number(value) : value
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(user); // in ra object state
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                placeholder="name"
                value={user.name}
                onChange={handleChange}
            />
            <input
                type="number"
                name="age"
                placeholder="age"
                value={user.age}
                onChange={handleChange}
            />
            <input
                type="email"
                name="email"
                placeholder="email"
                value={user.email}
                onChange={handleChange}
            />
            <button type="submit">submit</button>
        </form>
    );
}