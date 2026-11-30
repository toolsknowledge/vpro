//useEffect() - predefined hook
//useEffect() - used to encapsulate api calls
//it will exdcute only once
//execute after return

//useState() is the predefined hook
//store the componene data
import { useEffect,useState } from "react"

//axios the 3rd party library
//used to make GET,POST,PUT,DELETE,HEAD,TRACE,OPTIONS,PATCH,....
import axios from "axios"
const GetEx = ()=>{
    const [res,setRes] = useState([])
    //create arrow function
    const get_data = async ()=>{
        const { data } = await axios.get("https://jsonplaceholder.typicode.com/users")
        setRes(data)
    }
    
    useEffect(()=>{
        get_data()
    },[])
    
    
    return(
        <>
           <table border={1}
                  align="center"
                  cellSpacing={20}
                  cellPadding={20}>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>username</th>
                        <th>email</th>
                        <th>phone</th>
                        <th>website</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        res.map((element,index)=>{
                            return(<tr key={index}>
                                <td>{element.id}</td>
                                <td>{element.name}</td>
                                <td>{element.username}</td>
                                <td>{element.email}</td>
                                <td>{element.phone}</td>
                                <td>{element.website}</td>
                            </tr>)
                        })
                    }
                </tbody>
                <tfoot></tfoot>
           </table>
        </>
    )
}
export default GetEx