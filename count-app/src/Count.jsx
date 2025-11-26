import React,{ useState } from 'react'

function Count(){
    const [count,setCount]=useState(0)
    function increase(){
     setCount(c=>c+1)
    }
    function decrease(){
let number=document.getElementById('display')
        count>0? setCount(c=>c-1):console.log(`number can't go below zero`)
     
    }
return (<>
<div className="count-container">
    <button className="increase-button" onClick={increase}>Increase</button>
    <button className="decrease-button"onClick={decrease}>Decrease</button>
    <div id="display">{count}</div>
</div>
</>)
}
export default Count