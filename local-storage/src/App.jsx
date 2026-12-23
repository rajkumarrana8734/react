import { jsxs } from "react/jsx-runtime"


const App = () => {

   const user = {
      username : 'rajkumar',
      age : 20,
      city : 'surat'
     }

     localStorage.setItem('user',JSON.stringify(user));

     const users = JSON.parse(localStorage.getItem('user'));

     console.log(users)
  return (

    
    <div>
    
    </div>
  )
}

export default App
