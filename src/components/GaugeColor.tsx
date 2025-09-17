import React from 'react'
import styled from 'styled-components'

type Props = {
    color?: string
    handleClick?: (event: React.MouseEvent<HTMLDivElement>) => void
}

function GaugeColor({color, handleClick}:Props) {
    return (
        <Container bg={color} onClick={handleClick}>
        </Container>
    )
}

export default GaugeColor

const Container = styled('div')<{bg?:string}>`
    width: 50px;
    height: 50px;
    background-color: ${props => props.bg};
    cursor: pointer;
`