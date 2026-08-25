import React,{useState} from 'react'

const ArrayUsestate = () => {
    const[num,setNum]=useState({user:'sras',age:20})

    const btnClicked=()=>{
        const newNum={...num};
        newNum.user="srashti"
        newNum.age=29

        setNum(newNum)
    }
  return (
    <div>
      <h1>{num.user},{num.age}</h1>
     <button onClick={btnClicked}>click </button>
    </div>
  )
}

export default ArrayUsestate
