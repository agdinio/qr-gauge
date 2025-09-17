import React, { useState } from 'react'
import styled from 'styled-components'
import BackgroundImage from '../assets/images/background-interactive.png'
import SocketOverlay from '../components/SocketOverlay'
import GaugeColor from '../components/GaugeColor'

type ColorProps = {
    color:string
    isFull?:boolean
}

const GAUGE_COLORS = [
    {color: '#FF0000', isFull: true},
    {color: '#FF8C03'},
    {color: '#FFDF00'},
    {color: '#84B700'},
    {color: '#009000'},
]

function Gauge() {

    const [tint, setTint] = useState(GAUGE_COLORS[4].color);
    const [isFull, setFull] = useState(false);

    const onGaugeClick = (item:ColorProps) => {
        setTint(item.color);
        setFull(!!item.isFull);
    }

    return (
        <Container>

            <BGImage>

                <OverlayWrap>
                    <SocketOverlay color={tint}/>
                </OverlayWrap>

                <GaugeColorsWrap>
                    {
                        GAUGE_COLORS.map((item:ColorProps, index:number) => (
                            <GaugeColor key={index} color={item.color} handleClick={() => onGaugeClick(item)}/>
                        ))
                    }
                </GaugeColorsWrap>
                
                {
                    isFull && <BreakText/>
                }

            </BGImage>

        </Container>
    )
}

export default Gauge

const Container = styled.div`
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
`
const BGImage = styled.div`
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 480px;
    height: inherit;
    background-image: url(${props => BackgroundImage});
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;    
`
const OverlayWrap = styled.div`
    position: absolute;
    margin-left: auto;
    margin-right: auto;
    top: 13%;
`
const GaugeColorsWrap = styled.div`
    position: absolute;
    display: flex;
    flex-direction: column;
    bottom: 0;
    right: 0;
`
const BreakText = styled.span`
    position: absolute;
    &:after {
        content: 'BREAK';
        color: red;
        font-size: 50px;
    }
    top: 0
`