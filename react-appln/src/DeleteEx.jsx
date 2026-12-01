import axios from "axios";
import { useEffect } from "react";
const DeleteEx = ()=>{
    
    const delete_ex = async ()=>{
        const {data} = await axios.delete("https://dummyjson.com/users/1")
        console.log(data)
    }

    useEffect(()=>{
        delete_ex()
    },[])
    
    return(
        <>
                
        </>
    )
}
export default DeleteEx