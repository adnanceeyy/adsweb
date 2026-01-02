import React from 'react'
import Home from '../components/home'
import About from '../components/about'
import Keys from '../components/keys'
import Footbar from '../components/footbar'
import CoreProducts from '../components/coreProducts'

export default function Mainpage() {
  return (
    <div className='behavior'>
        <Home />
        <About />
        <CoreProducts />
        <Keys />
        <Footbar />
    </div>
  )
}
