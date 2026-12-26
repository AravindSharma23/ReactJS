import React,{useState} from 'react'

export const UseCallbackHook = () => {
  const [name,setName] = useState('');
  const [counter,setCounter] = useState(0);
  return (
    <>
        <div style={{fontSize:"20px"}}>useCallbackHook</div>
       
    </>
  )
}
