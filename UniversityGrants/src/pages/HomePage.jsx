import React from 'react'
import Navbar from '../component/Navbar'
import Head from '../component/Head'
import About from '../component/About'
import Support from '../component/Support'
import Query from '../component/Query'
import Path from '../component/Path'

function HomePage() {
  return (
    <>
    <Navbar/>
    <Head/>
    <About/>
    <Path/>
    <Support/>
    <Query/>
    </>
  )
}

export default HomePage 