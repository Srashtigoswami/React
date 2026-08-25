import React from 'react'

const App = () => {

  function btnclicked(){
    console.log('button is clicked');
  }

  function mouseEnter(){
   Console.log('Mouse Entered');
  }
  return (
    <div>
      <button onMouseEnter={mouseEnter} onDoubleClick={btnclicked}>click here</button>
      <button>Explore This</button>
      </div>
  )
}

export default App
