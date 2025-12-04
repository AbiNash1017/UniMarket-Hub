import React from 'react'
import { Box, useColorModeValue } from '@chakra-ui/react'
import Navbar from '../src/components/Navbar.jsx'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../src/pages/HomePage.jsx'
import CreatePage from '../src/pages/CreatePage.jsx'
// import './App.css'

function App() {


  return (
    <>
      <h1 className=" top-11 left-4 text-3xl font-bold  bg-gray-400 text-center ">
        <Box minH={"100vh"} bg={useColorModeValue("gray.200", "gray.900")}>
          <Navbar />
          <Routes>
            <Route path='/Ecom' element={<HomePage />} />
            <Route path='/Create' element={<CreatePage />} />
          </Routes>
        </Box>
      </h1>
    </>
  )
}

export default App
