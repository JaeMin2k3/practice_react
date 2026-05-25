import type { ChildButtonProp } from "../../types/types";

export default function ChildButton({ onclick }: ChildButtonProp) {
    return (
        <>
            <button onClick={() => onclick("Gửi dữ liệu lên cha")}>click</button>
        </>
    )
}