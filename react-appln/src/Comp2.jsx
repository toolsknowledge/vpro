import { useContext } from "react"
import Global from "./Global"

const Comp2 = ()=>{
    const msg = useContext(Global)
    return(
        <>
            <h1>{msg}</h1>
        </>
    )
}
export default Comp2

























// import Comp1 from "./Comp1.jsx"

// const Comp2 = ()=>{
//     return(
//         <>
//             <Comp1></Comp1>
//             <h1> Comp2 !!!</h1>
//         </>
//     )
// }
// export default Comp2