import vproHook from "./vproHook"

const DemoEx = ()=>{
    const {x,increment,decrement,reset} = vproHook()
    return(
        <>
            <h1>{x}</h1>
            <button onClick={()=>increment()}>Button1</button>
            <button onClick={()=>decrement()}>Button2</button>
            <button onClick={()=>reset()}>Button3</button>
        </>
    )
}
export default DemoEx