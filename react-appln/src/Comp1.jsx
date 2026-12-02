import Global from "./Global"
import Comp2 from "./Comp2"
const Comp1 = ()=>{
    return(
        <>
           <Global.Provider value={"Hello"}>
                <Comp2></Comp2>
            </Global.Provider> 
        </>
    )
}
export default Comp1


























// const Comp1 = ()=>{
//     return(
//         <h1>Comp1 !!!</h1>
//     )
// }
// export default Comp1