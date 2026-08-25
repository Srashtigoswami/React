import React,{useState} from 'react'

const Usestate = () => {
    // let a=20;
  // function changeA(){
  //   console.log(a);
  //   a=30;
  //   console.log(a);

const[num, setNum]=useState(10)

function changeNum(){
 setNum(30)
}
  
  
  return (
    <div>
      <h1>value of a is {num}</h1>
      <button onClick={changeNum}>Click</button>
    </div>
  )
}
  


export default Usestate

