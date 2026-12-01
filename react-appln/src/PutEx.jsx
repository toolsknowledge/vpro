import axios from "axios"
import { useRef,useState } from "react"
const PutEx = ()=>{
    const ref1 = useRef(null)
    const ref2 = useRef(null)
    const ref3 = useRef(null)
    const ref4 = useRef(null)
    const [res,setRes] = useState({})
    const update_fn = async ()=>{
        const {data} = await axios.put("https://dummyjson.com/users/1",{"firstName":ref1.current.value,
                                                         "lastName": ref2.current.value,
                                                         "age":parseInt(ref3.current.value),
                                                         "email":ref4.current.value
        })
        setRes(data)
    }
    return(
        <>
            <input type="text" ref={ref1} placeholder="enter first name"></input> 
            <br></br><br></br>
            <input type="text" ref={ref2} placeholder="enter last name"></input>
            <br></br><br></br>
            <input type="number" ref={ref3} placeholder="enter age"></input>
            <br></br><br></br>
            <input type="email" ref={ref4} placeholder="enter email"></input>  
            <br></br><br></br>
            <button onClick={update_fn}>Update</button>  
            <br></br><br></br>
            <p>{JSON.stringify(res)}</p>   
        </>
    )
}
export default PutEx