import axios from 'axios'
import { useEffect, useState } from 'react'

const App = () => {

  const [userdata,setuserdata] = useState([]);
  const [index, setindex] = useState(1);

const getdata =async ()=>{
 const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=16`)
    setuserdata(response.data);
    console.log(response.data);
}

useEffect(function(){
  getdata();
},[index])
let printUserdata = <h3 className='nav'>Loading</h3>

if(userdata.length>0){
  printUserdata = userdata.map(function(elem,idx){

    return <div className='container' key={idx}>
    <a href={elem.url}> 
    <div>
      <div className='imgbox' >
      <img src={elem.download_url} alt='' />
    </div>
    <h2 >{elem.author}</h2>
    </div>

    </a>

    </div>


  })
}
  return (
    
    <div>
      
      <div className='pics'> {printUserdata}</div>
      <div className='btn'>
        <button onClick={function(){
           if(index>1){
            setindex(index-1);
            setuserdata([]);
           }
        }}>
          Prev
        </button>
<h3>page {index}</h3>
        <button onClick={function(){
             setuserdata([]);
               setindex(index+1);
               
        }}>
          Next
        </button>
      </div>
    </div>


  )
}

export default App
