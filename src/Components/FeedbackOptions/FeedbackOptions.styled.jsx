import styled from "styled-components";

export const ButtonBlock = styled.ul `
    display: flex;
    flex-direction: row;
    /* justify-content: center; */
    padding-left: 0x;

    button{ 
    color: #fff;
    font-size: 1em;
    padding: 6px 15px;
    background-color: rgb(124, 124, 124);
    border-radius: 4px;
    border: none;
    }
    
    li:not(:first-child) {
    margin-left: 7px;
    }
`;