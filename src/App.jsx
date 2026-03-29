import React from 'react'
import NavBar from './components/navbar/NavBar'
import CenterText from './components/Center/CenterText';
function App() {
  return (
    <div className='text-white h-screen w-full bg-cover bg-center  bg-[url(https://images.prismic.io/arock-website-2023/d4147892-cb03-4582-af32-326bb109803f_AROCK-_1502.jpg?fm=webp&q=100&fit=crop)]' >
      <NavBar />
      <CenterText/>
      </div>
  )
}

export default App