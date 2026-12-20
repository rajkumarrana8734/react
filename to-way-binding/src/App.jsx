import React from 'react'

const App = () => {

const formSubmit = (e)=>{
      alert('submited');
      e.preventDefault();
}

  return (
    <div>
      <form onSubmit={(e)=>{
   formSubmit(e); 
      }}>
        <input required type="text" placeholder='enter'/><br/>
        <button>Click</button>
      </form>
    </div>
  )
}

export default App
