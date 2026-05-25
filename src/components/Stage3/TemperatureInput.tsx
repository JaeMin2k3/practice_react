import { useState } from "react";

type TemperatureInputProp = {
    onSendTemperature: (data: string) => void;
};

export default function TemperatureInput({ onSendTemperature }: TemperatureInputProp) {
    const [temperature, setTemperature] = useState("");

    return (
        <>
            <input
                type="text"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                placeholder="Nhập nhiệt độ..."
            />
            <button onClick={() => onSendTemperature(temperature)}>
                Gửi nhiệt độ
            </button>
        </>
    );
}