// App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useUser } from "./context/AuthContext";
import LoginForm from "./pages/LoginForm";
import UserProfile from "./pages/UserProfile";
import Navbar from "./components/statge4/Navbar/Navbar";
export default function App() {
  const { user } = useUser();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginForm />} />
        <Route
          path="/profile"
          element={user ? <UserProfile /> : <Navigate to="/login" />}
        />
        <Route path="*" element={<Navigate to={user ? "/profile" : "/login"} />} />
      </Routes>
    </>

  );
}