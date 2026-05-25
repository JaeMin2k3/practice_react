import { useRef, useState } from "react";

export default function FruitList() {
    const [fruit, setFruit] = useState<string[]>(["Táo", "Cam", "Chuoi"]);
    const newFruit = useRef<HTMLInputElement>(null);
    function createFruit() {
        setFruit(prev => [...prev, newFruit.current?.value])
    }
    function filterFruit(index1: number) {
        setFruit(prev => prev.filter((item, index) => index !== index1));
    }
    return (
        <>
            {
                fruit.map((item, index) => {
                    return (
                        <>
                            <h1 key={index}>{item}</h1>
                            <button onClick={() => filterFruit(index)}>delete</button>
                        </>

                    )
                })
            }
            <input type="text" ref={newFruit} />
            <button onClick={createFruit}>create Fruit</button>
        </>
    )
}