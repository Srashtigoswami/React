import React,{useState} from 'react'

const Usestate = () => {

    const[num,setNum]=useState(10)
      const btnClicked=()=>{
        console.log(num);
        setNum(20)
        
      }
  return (
      <div>
      <h1>{num}</h1>
      <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default Usestate
