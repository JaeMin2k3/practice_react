
import { useUser } from "../context/AuthContext";
import '../pages/css/UserProfile.css'
export default function UserProfile() {
    const context = useUser();

    return (
        <>  {context.user &&
            <div className="profile" >
                <h1>User Profile</h1>
                <p>Username: {context.user!.user}</p>
                <p>Email: {context.user!.email}</p>

            </div>}
        </>
    )
}