"use client";

import styled from "styled-components";

import {useState} from "react";
import Link from "next/link";

const StyledDiv=styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background: lightblue;
`;

const H1 = styled.h1`
    color: darkslateblue;
    font-size: calc(40px + 0.9vw);
`;

const P = styled.p`
    color: darkslateblue;
    font-size: calc(15px + 0.9vw);
`;

const ButtonLink = styled(Link)`
    color: darkslateblue;
    padding: 10px;
`;

export default function Home() {

  const [city, setCity] = useState("");

  return (
      <>
      <StyledDiv>
        <H1>Get your city's weather!</H1>
        <P>Enter your city's name</P>
        <input type="text" value={city} placeholder="City Name" onChange={(e) => setCity(e.target.value)}/>
        <ButtonLink href={`/${city}`}>Get Weather</ButtonLink>
      </StyledDiv>
      </>
  );
}
