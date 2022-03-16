import styled, { css } from 'styled-components'
import { SidebarProps } from './index'

export const SidebarContainer = styled.aside<SidebarProps>`
    overflow-y: hidden;
    transition: margin-left .4s ease-in all;
    ${p =>
        p.sidebar === true &&
        css`
            width: 0;
        `
    }
`