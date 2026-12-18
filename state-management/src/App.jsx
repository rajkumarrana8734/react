

const App = () => {
  let a =10;
  function changeA(){
    let a=30;
    console.log(a)

  }

  return (
    <div>
      <h1>The value are 10</h1>
      <button onClick={changeA}>Change</button>
    </div>
  )
}

export default App
