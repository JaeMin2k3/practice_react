import { useState } from "react";
import Parent from "./Parent";

export default function Grandpa() {
    const [userName, setUserName] = useState<string>("minh");
    return (
        <>
            <Parent userName={userName} />
        </>
    )
}