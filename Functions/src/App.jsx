

const App = () => {
function btn(){
  console.log('typing')
}
function inp(elem){
  console.log(elem.target.value);
}

  return (
    <div>
      <button onClick={(btn)}>Click</button>
      <input onChange={(inp)} type="input" placeholder="enter" />
    </div>
  )
}

export default App
