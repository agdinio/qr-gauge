import { useState } from 'react'
import './App.css'
import styled from 'styled-components'
import {Routes, Route, BrowserRouter as Router} from 'react-router-dom'
import Home from './pages/Home'
import Gauge from './pages/Gauge'
import Landing from './pages/Landing'

function App() {
    return (
        <Container>
            <Router>
                <Routes>
                    <Route path='/' element={<Home/>}/>
                    <Route path='/gauge' element={<Gauge/>}/>
                    <Route path='/landing' element={<Landing/>}/>
                </Routes>
            </Router>
        </Container>
    )
}

export default App

const Container = styled.div`
    min-width: 100vw;
    min-height: 100%;
    display: flex;
    flex-direction: column;
`

