import { useState } from "react"
const Counterfn =()=>{
    const [count, setCount] =useState(0)
    const [colors, setColors ] =useState('green')

return(
<>
<h1>counter</h1>
<h2 style={{color:colors}} >count :{count}</h2>
<button onClick={()=>setColors('red')}style={{ marginLeft: "15px",padding:'8px',backgroundColor:'blueviolet',color:'white' }}>change color</button>
<button onClick={()=>setCount(count=>count<=0 ?0:count-1)}style={{ marginLeft: "15px",padding:'8px',backgroundColor:'blueviolet' }}>deccrement</button>
<button onClick={()=>setCount(count=>count+1)}style={{ marginLeft: "15px",padding:'8px',backgroundColor:'blueviolet' }}>increment</button>
<button onClick={()=>setCount( count=>count=0)}style={{ marginLeft: "15px",padding:'8px',backgroundColor:'blueviolet' }}>reset</button>

</>




)


}
export default Counterfn





