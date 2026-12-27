import React, { useMemo, useState } from 'react'
/* 

useMemo() is a React Hook that memoizes the result of a calculation and recalculates it only when its dependencies change.


useMemo() is a React Hook that memoizes the result of a calculation and recalculates it only when its dependencies change.
Memory optimization and boost app performance.
It stores the value of state and it renders when the state is changed just like useEffect hook.
Here it can be done by useEffect but we have to use another state to use with useEffect . 
so useMemo is a correct hook.
*/
export const UseMemoHook = () => {
  const [input,setInput] = useState(0);
 
  function slowFunction(input){
    for(let i=0;i<1000000000;i++){}
    return input*2
  }
  const doubleNumber = useMemo(()=>{
    return slowFunction(input )
  },[input])
  return (
    <>
    <div style={{fontSize:"20px"}}>useMemoHook</div>
    <input type="number" value={input} onChange={(e)=>{setInput(e.target.value)}} />
    <p>Final Number is {doubleNumber}</p>
    <hr />
    </>

  )
}
