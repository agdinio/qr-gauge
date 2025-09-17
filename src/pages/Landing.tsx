import React from 'react'
import styled from 'styled-components'
import BackgroundImage from '../assets/images/hero-image.png'
import DrillbitsImage from '../assets/images/drillbits.png'


function Landing() {
    return (
        <Container>
            <Title>LANDING PAGE</Title>
            <OverlayImage src={DrillbitsImage}/>
        </Container>
    )
}

export default Landing

const Container = styled.div`
    position: relative;
    height: 100vh;
    display: flex;
    justify-content: center;
    background-image: url(${props => BackgroundImage});
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center; 
`

const OverlayImage = styled.img`
    position: absolute;
    height: 300px;
    background: rgba(255,255,255, 0.2);
    border-radius: 15px;
    padding: 20px;
    bottom: 0;
    right: 0;
    margin: 20px;
`

const Title = styled.span`
    color: #ffffff;
    font-size: 50px;
`