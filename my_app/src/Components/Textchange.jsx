import { useState } from "react"
import '.           /Textchange.css'


const Textchange = () =>{
    const [isvalid,setisvalid]=useState(false)

    const toggletext =()=>{
    
        setisvalid(!isvalid);

    }





return(
 

    <>
    <div style={{textAlign: "center", marginTop: "80px" }}>
    <button className="toggle_ btn" style={{ backgroundColor: "blue", fontSize:'28px',padding: "10px", color:'white'  ,cursor: "pointer" }} onClick={toggletext}>{isvalid ? 'hide': "show" }</button>
    {isvalid && <p className="text" style={{fontSize:"30px", fontFamily:'cursive'}}>Welcome to react</p>}
    </div>
    </>
)

}
export default Textchange














