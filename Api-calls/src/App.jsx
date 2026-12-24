// import React from 'react'

// const App = () => {

//  async function api  (){
//     const Api = await fetch('https://jsonplaceholder.typicode.com/posts') ;
//     const data = await Api.json();
//     console.log(data);
//   }
//   return (
//     <div>
//       <button onClick={api}>Click Me</button>
//     </div>
//   )
// }

// export default App



import axios from 'axios';
import { useState } from 'react';

const App = () => {

const [data,setdata] = useState([])


const getdata = async()=>{
  const res =await  axios.get('https://jsonplaceholder.typicode.com/posts')

  setdata(res.data);
}
  return (
    <div>
      
    <button onClick={getdata}>click</button>
<div>
    {data.map(function(elem,idx){
      return <h1 > hello {idx}</h1>
    })}

    </div>
    </div>
  )
}

export default App

