import { useState,useEffect } from "react";

function Fetch(){
    const [value,setValue]=useState([]);
    useEffect(()=>{
        fetch("https://my-json-server.typicode.com/typicode/demo")
        then(res=>res.json())
        .then(data=>setValue(data));

    },[]);npm install express
    return(
        <ul>
            {
                value.map(val=>(
                    <li key={val.id}>{val.name}</li>
                ))
            }
        </ul>
    );
}
export default Fetch;