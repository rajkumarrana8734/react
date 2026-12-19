import { useState } from "react";



// function App(){
//   const [a, set] = useState(20);
// function changenum(){
//   set(50);
// }
  

//   return (
//     <div>
//       <h1>The value are {a}</h1>
//       <button onClick={changenum}>Change</button>
//     </div>
//   )
// }

// export default App




const App = () => {
const [num, setnum] = useState(0)

function jump5(){
   setnum(num-5);
}

function increase(){
    setnum(num+2);
}

function decrease(){
     setnum(num-1);
}

function jump(){
    setnum(num+5)
}

function reset(){
   setnum(0)
}

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={jump5}>Jump by -5</button>
      <button onClick={increase}>increase</button>
      <button onClick={reset}>reset</button>
      <button onClick={decrease}>decrease</button>
      <button onClick={jump}>Jump by +5</button>
    </div>
  )
}

export default App



// const App = () => {
//   const [users, setUser] = useState({ name: "raj", age: 20 });

//   function btn() {
//     // Curly braces {} use karein object copy karne ke liye
//     const newUser = { ...users, name: "narayan" };
//     setUser(newUser);
//   }

//   return (
//     <div>
//       <h1>user: {users.name} {users.age}</h1>
//       <button onClick={btn}>Change Name</button>
//     </div>
//   );
// };

// export default App;


