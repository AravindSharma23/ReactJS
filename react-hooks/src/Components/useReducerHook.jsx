import React, { useReducer } from 'react'

/* 
->used to manage complex states in app
->
*/

export const UseReducerHook = () => {

   const[state,dispatch] =  useReducer(reducer,initialState);
   const increaseCount = ()=>{
    dispatch({type:'increase'});
   }
   const decreaseCount = ()=>{
    dispatch({type:'decrease'});

   }

  return (
    <>
        <div>useReducerHook</div>
        <p>Count :{state.count} </p>
        <button onClick={increaseCount}>Increase</button>
        <button onClick={decreaseCount}>Decrease</button>

    
    </>
  )
}

const initialState = {count:0};
const reducer = (state,action)=>{
    switch(action.type){
        case 'increase':
           return {count : state.count+1};
        case 'decrease' :
            return {count : state.count-1};
        default:
            return state;

    }
}
