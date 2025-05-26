import React, { memo } from 'react'
import NavBar0 from './NavBar0'
import NavBar1 from './NavBar1'
import NavBar2 from './NavBar2'

const NavBar=()=>{
  return (
     <>
               <NavBar0/>
               <NavBar1/>
               <NavBar2/>
      </>
  )
}

export default memo(NavBar);