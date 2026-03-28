import styled from "styled-components";
import {Weather} from "@/app/interfaces/weather";

const WeatherCardWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 30px;
    border: 1px solid darkslateblue;
    margin: 10px;
    width: 200px;
    border-radius: 10px;
    background-color: lightblue;
`;

const H2 = styled.h2`
    color: darkslateblue;
    text-align: center;
`;

const P = styled.p`
    justify-content: center;
    color: darkslateblue;
    text-align: center;
`;

export default function WeatherCard(props:Weather){
    return(
        <WeatherCardWrapper>
            <H2>{new Date(props.datetime).toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric", //changed format of date
            })}</H2>
            <P>Conditions: {props.conditions}</P>
            <P>Humidity: {props.humidity}</P>
            <P>Precip: {props.precip}</P>
            <P>Range: {props.tempmin}°-{props.tempmax}°</P>
            <P>Temp: {props.temp}</P>
            <P>Windspeed: {props.windspeed}</P>
            <P>Pressure: {props.pressure}</P>
            <P>Sunrise: {props.sunrise}</P>
            <P>Sunset: {props.sunset}</P>
        </WeatherCardWrapper>
    )
}
