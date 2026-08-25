import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>
   
     {/* /* <div className="card">
     <img src="https://plus.unsplash.com/premium_photo-1711434824963-ca894373272e?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="couple" />
      <h1>srashti goswami</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      <button>view profile</button>
     
    
     </div>  */ }
    <Card user="Piyush"/>
    <Card user="Srashti"/>
    </div>
  )
}

export default App
