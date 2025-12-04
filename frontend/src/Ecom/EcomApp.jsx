import { Box, useColorModeValue } from '@chakra-ui/react'
import React from 'react'
import Navbar from '../Ecom/components/Navbar.jsx'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../Ecom/pages/HomePage.jsx'
import CreatePage from '../Ecom/pages/CreatePage.jsx'
const EcomApp = () => {
  return (
    <>
    <Box minH={"100vh"} bg={useColorModeValue("gray.200", "gray.900")}>
      <Navbar/>
        <Routes>
<Route path='/Ecom' element={<HomePage/>}/>
<Route path='/Create' element={<CreatePage/>}/>
        </Routes>
    </Box>
    </>
  )
}

export default EcomApp