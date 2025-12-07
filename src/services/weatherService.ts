import axios from "axios";

const API_KEY = "795f073160284090db465b9cd059e31b"
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export interface WeatherResponse {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
}

export async function getWeather(city: string): Promise<WeatherResponse> {
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      q: city,
      appid: API_KEY,
      units: "metric",
      lang: "pt_br"
    }
  });
  return response.data;
}

