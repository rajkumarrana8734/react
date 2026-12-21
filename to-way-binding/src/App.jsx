import { useState } from "react";

``

const App = () => {


  const [title, setTitle] = useState('');
const formSubmit = (e) => {
      e.preventDefault();
      alert('submited by',title);
    console.log('submited by',title);
      setTitle('');
}

  return (
    <div>
      <form onSubmit={(e)=>{
   formSubmit(e); 
      }}>
        <input  value={title} type="text" placeholder='enter' onChange={(e)=>{
            setTitle(e.target.value);
        }}/><br/>
        <button>Click</button>
      </form>
    </div>
  )
}

export default App
