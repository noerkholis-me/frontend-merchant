import styled from 'styled-components'

export const HeaderContainer = styled.nav`
    min-height: 50px;
    width: 85%;
    left: 15%;
    position: relative;
    background: white;
    border-bottom: 1px solid #dee2e6;
    align-items: center;

    @media only screen and (max-width: 600px) {
        width: 100%;
        left: unset;
    }
`