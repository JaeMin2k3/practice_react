import type { HelloProp} from "../types/types";

export default function Hello(props: HelloProp){
  return(
    <>
      Xin chào {props.name}, {props.age} age
    </>
  )
}