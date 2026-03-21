import React, { useState } from 'react'

const UseStateHook = () => {
    const [color,setColor] = useState("red");
    const redBtn = ()=>{
        setColor("red");
    }
    const greenBtn = ()=>{
        setColor("green");
    }
    const blueBtn = ()=>{
        setColor("blue");
    }
    const orangeBtn = ()=>{
        setColor("orange");
    }
  return (
    <div>useStateHook
     <p style={{color:`${color}`}}>{color}</p>
     <button onClick={redBtn}>Red</button>
     <button onClick={greenBtn}>Green</button>
     <button onClick={blueBtn}>Blue</button>
     <button onClick={orangeBtn}>Orange</button>
     <hr />
     </div>
  )
}

export default UseStateHook
