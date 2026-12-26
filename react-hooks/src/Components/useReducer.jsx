import React, { useReducer } from 'react'
/* 
It cann't rerender its child components.And it can used to manage state like useState.
unlike by using useState can rerenders all child components every time  but  reducer is not like that.

*/
const countReducer = (state,action)=>{
  switch(action.type){
    case "INCREMENT": 
    return {count : state.count+1};
    case "DECREMENT":
        return {count : state.count-1};
    case "RESET":
        return {count : 0};
    default :
    throw Error("Invalid Action");
  }
}
export const UseReducer = () => {
   const [state,dispatch] =  useReducer(countReducer,{count:0});
   const temp = useReducer(countReducer,{count:0});
   console.log("temp ",temp);
  return (
    <>
    <div>useReducer</div>
    <p>count : {state.count}</p>
    <button onClick={()=>dispatch({type:"INCREMENT"})}>Increment</button>
    <button onClick={()=>dispatch({type:"DECREMENT"})}>Decrement</button>
    <button onClick={()=>dispatch({type:"RESET"})}>Rest</button>
    <hr/>
    </>
  )
}
