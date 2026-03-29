import React from 'react'
import LodeChild from './LodeChild'

function LodeParent() {
  return (
    <div className='h-0.5 fixed w-full bg-transparent top-0 left-0 z-50'>
      <LodeChild/>
    </div>
  )
}

export default LodeParent