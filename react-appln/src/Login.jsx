import { useRef,useState } from "react";
import axios from "axios"

const Login = ()=>{
    const uname = useRef(null)
    const upwd = useRef(null)
    const [res,setRes] = useState({})
    const login_fn = async ()=>{
        const {data} = await axios.post("https://dummyjson.com/auth/login",
                                            {"username":uname.current.value,
                                             "password":upwd.current.value})
        setRes(data)
    }

    return(
        <>
            <input type="text" ref={uname} placeholder="enter username"></input>
            <br></br><br></br>
            <input type="password" ref={upwd} placeholder="enter password"></input>
            <br></br><br></br>
            <button onClick={login_fn}>Login</button>
            <br></br><br></br>
            <p>{JSON.stringify(res)}</p>
        </>
    )
}
export default Login