import Child from "./Child";


export default function Parent({ userName }: { userName: string }) {
    return (
        <>
            <h1>Parent</h1>
            <Child userName={userName} />
        </>
    )
}