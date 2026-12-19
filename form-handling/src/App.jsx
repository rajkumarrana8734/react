import React from 'react'

const App = () => {

  const submit = (e) =>{
   alert('submitted')
   e.preventDefault();
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        submit(e);
      }}>
      <input type='text' placeholder='enter fname'/>
      <input type='text' placeholder='enter lname'/>
      <input type='submit' />
       </form>
    </div>
    
  )
}

export default App
