
"use client";

import {useParams} from "next/navigation";
import useSWR from "swr";
import WeatherCard from "../components/weatherCard";
import styled from "styled-components";
import {Weather} from "@/app/interfaces/weather";

const WeatherContentWrapper = styled.main`
    width: 80vw;
    margin: auto;
    background-color: darkblue;
`;

const CityName = styled.h1`
    color: lightblue;
    text-align: center;
    padding-top: 30px;
`;

const WeatherCardsContainer = styled.div`
    display: flex;
    flex-flow: row wrap;
    border: darkblue 5px solid;
`;

export default function CityPage() {

    const params = useParams();

    // Fetch weather data with SWR
    const {data, error} = useSWR(`/api/getWeather?city=${params.city}`,
        (url) =>
            fetch(url)
                .then((res) => res.json())
    );

    // Handle error and loading states
    if (error) return <div>Failed to load</div>;
    if (!data) return <div>Loading...</div>;
    // if (!data.days || data.days.length === 0) {
    //     return <div>Invalid city name</div>; // checking to see if invalid city name entered
    // }

    // If there is data, get the days otherwise an empty array.
    const days = data?.days || [];

    return (
        <WeatherContentWrapper>
            <CityName>{decodeURIComponent(params.city as string)}</CityName>
            <WeatherCardsContainer>
                {
                    days.map((weather: Weather, i: number) =>
                        (
                            <WeatherCard
                                key={i}
                                datetime={weather.datetime}
                                conditions={weather.conditions}
                                humidity={weather.humidity}
                                precip={weather.precip}
                                tempmin={weather.tempmin}
                                tempmax={weather.tempmax}
                                temp={weather.temp}
                                windspeed={weather.windspeed}
                                pressure={weather.pressure}
                                sunrise={weather.sunrise}
                                sunset={weather.sunset}
                            />
                        )
                    )
                }
            </WeatherCardsContainer>
        </WeatherContentWrapper>
    );
}
