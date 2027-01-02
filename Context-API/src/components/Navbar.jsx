import { useState } from 'react'
import Nav2 from './Nav2'

const Navbar = (props) => {
console.log(props.children[0])
console.log(props.children[1])
   
  return (
    <div className='navbar'>
      <h1>Meta</h1>
        {props.children[0]}
        {props.children[1]}
      <Nav2  theme={props.theme}/>
    </div>
  )
}

export default Navbar