import { useEffect, useState } from "react"

const App = () => {

const [a, setA] = useState(10);
const [b, setB] = useState(10);
const [message, setMessage] = useState("");
const [message2, setMessage2] = useState("");


useEffect(function (){
  if (a > 10) {
      setMessage(`Value A increase of ${a}`);
    }

},[a])

useEffect(function (){
  if (b < 10) {
      setMessage2(`Value B decrease of ${b}`);

    }

},[b])

  return (
    
    <div>
      {message && <h1 className="show" >{message}</h1>}
      {message2 && <h1 className="show2" >{message2}</h1>}
      
      <h1 >Value up {a}</h1>
      <h1>value down {b}</h1>
      <button onClick={()=>{
         setA(a+1);
      }}>ClickA</button>
      <button onClick={()=>{
        setB(b-1);
      }} >ClickB</button>

  

      
    </div>
  )
}

export default App
