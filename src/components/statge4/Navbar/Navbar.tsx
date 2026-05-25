import { useUser } from "../../../context/AuthContext";
import styles from "./Navbar.module.css";

export default function Navbar() {
    const { user, setUser } = useUser();

    const handleLogout = () => {
        setUser(null);
    };

    return (
        <nav className={styles.navbar}>
            {/* Logo */}
            <div className={styles.logo}>
                <span className={styles.logoIcon}>⚡</span>
                <span>ReactAuth</span>
            </div>

            {/* Right section */}
            <div className={styles.rightSection}>
                {user ? (
                    <div className={styles.userInfo}>
                        {/* Avatar */}
                        <div className={styles.avatar}>
                            {user.user?.charAt(0).toUpperCase() || "U"}
                        </div>

                        {/* Welcome text + username */}
                        <div className={styles.welcomeText}>
                            Xin chào, <strong className={styles.userName}>{user.user}</strong>
                        </div>

                        {/* Logout button */}
                        <button className={styles.logoutBtn} onClick={handleLogout}>
                            Đăng xuất
                        </button>
                    </div>
                ) : (
                    <div className={styles.userInfo}>
                        <button className={`${styles.authBtn} ${styles.loginBtn}`}>
                            Đăng nhập
                        </button>
                        <button className={styles.authBtn}>
                            Đăng ký
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
}