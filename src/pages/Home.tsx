import React from 'react'
import {QRCodeSVG} from 'qrcode.react';
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

function Home() {

    const navigate = useNavigate();

    return (
        <Container>
            <QRWrapper>
                <Text onClick={() => navigate('/gauge')}>Gauge</Text>
                <QRCodeSVG
                    value={'http:/localhost:5173/gauge'}
                    size={200}
                    bgColor={'#fff'}
                    fgColor={'#000'}
                />
            </QRWrapper>
            <QRWrapper>
                <Text onClick={() => navigate('/landing')}>Landing</Text>
                <QRCodeSVG
                    value={'http://localhost:5173/landing'}
                    size={200}
                    bgColor={'#fff'}
                    fgColor={'#000'}
                />
            </QRWrapper>
        </Container>
    )
}

export default Home

const Container = styled.div`
    width: 100%;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
`

const QRWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
`
const Text = styled.span`
    font-size: 20px;
    font-weight: 600;
    cursor: pointer;
    &:hover {
        font-weight: 800;
    }
`