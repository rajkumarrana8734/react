import Navbar from './components/Navbar'
import { useState } from 'react'

const App = () => {

   const [theme, settheme] = useState('light')
  return (
    <div>
      <Navbar theme={theme} >
        <h2>Inroll</h2>
        <h3>Call</h3>
      </Navbar>
    </div>
  )
}

export default App