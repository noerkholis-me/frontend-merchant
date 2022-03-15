import styled from 'styled-components'

export const SidebarContainer = styled.aside`
    height: 100vh;
    width: 15%;
    background-color: #FFF;
    box-shadow: 0 14px 28px rgba(0,0,0,.25),0 10px 10px rgba(0,0,0,.22);
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    z-index: 99999;
    transition: margin-left .3s ease-in-out,width .3s ease-in-out;
    width: 250px;

    @media only screen and (max-width: 600px) {
        display: none;
    }
`