import React, { createContext, useState } from "react";
import { useContext } from "react";
const userContext = createContext();
const UseContextHook = ()=>{
  const [name,setName] = useState('Aravind');
  return(
   <>
    <userContext.Provider value={name}>
      <ParentComponent/>
    </userContext.Provider>
   </>
  )
}
function ParentComponent(){
  return <ChildComponent1/>
}
function ChildComponent1(){
  return <ChildComponent2/>
}
function ChildComponent2(){
  return <ChildComponent3/>
}
function ChildComponent3(){
  return <ChildComponent4/>
}
function ChildComponent4(){
  const name = useContext(userContext)
  return (
    <p>my name is {name}</p>
  )
}
export default UseContextHook;