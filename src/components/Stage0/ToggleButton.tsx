import { useState } from "react";

export default function ToggleButton(){
  const [lightState, setLightState] = useState<string>("TURN OFF");
  function clickButton(){
    if(lightState === "TURN OFF") setLightState("TURN ON");
    else setLightState("TURN OFF")
  }
  return(
    <>
      <h1>{lightState}</h1>
      <button onClick={clickButton}>click</button>
    </>
  )
}