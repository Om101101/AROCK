import React from 'react'
import Logo from './Logo';
import Menu from './Menu';

function NavBar() {
  return (
    <div className='flex w-full items-center justify-between px-7 py-6' >
      <Logo/>
      <Menu/>
    </div>
  )
}

export default NavBar