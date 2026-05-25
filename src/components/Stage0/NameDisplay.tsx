import { useEffect, useRef, useState } from "react"

export default function NameDisplay() {
    const [text, setText] = useState<string>('');
    useEffect(() => {
        console.log("bạn vừa gõ: " + text)
    }, [text])
    return (
        <>
            <input type="text" placeholder="enter your name" value={text} onChange={(e) => setText(e.target.value)} />
            <p>Bạn vừa gõ: {text}</p>
        </>
    )
}