import { useState,useMemo } from "react"

const UseMemoHook = ()=>{
  //create x variable
  //display x variable
  //modify x variable (onClick event)
  const [x,setX] = useState(100)

  const [y,setY] = useState(2)

  const square = useMemo(()=>{
    console.log("Hello")
    return y*y
  },[y])

  return(
    <>
        <p>X : {x}</p>
        <button onClick={()=>setX(x+1)}>ModifyX</button>

        <p>Square : {square}</p>

        <button onClick={()=>setY(y+1)}>ChangeY</button>
    </>
  )
}
export default UseMemoHook