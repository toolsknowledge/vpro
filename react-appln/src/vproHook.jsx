import { useState } from "react"
const vproHook = ()=>{
    const [x,setX] = useState(0)

    const increment = ()=>{
        setX(x+1)
    }

    const decrement = ()=>{
        setX(x-1)
    }

    const reset = ()=>{
        setX(0)
    }

    return {
        x,
        increment,
        decrement,
        reset
    }

}
export default vproHook