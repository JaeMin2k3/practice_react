import type { ButtonProp } from "../types/types";

export default function Button({label, color = "blue", onclick}: ButtonProp){
  return(
      <>
        <h1>{label}</h1>
        <h1>{color}</h1>
        <button onClick={onclick}>create</button>
      </>
  )
}