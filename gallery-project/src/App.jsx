import axios from 'axios'
import { useState } from 'react'

const App = () => {

  const [userdata,setuserdata] = useState([]);
const getdata =async ()=>{
 const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=30')
    setuserdata(response.data);
    console.log(response.data);
    
}
let printUserdata = 'No user data available'

if(userdata.length>0){
  printUserdata = userdata.map(function(elem,idx){
    return  <div>
      <img src={elem.download_url} alt='' />
    </div>
  })
}
  return (
    <div>
      <button onClick={getdata}>Click</button>

      <div>{printUserdata}</div>
    </div>


  )
}

export default App
