import { http } from "./http";
import { endpoints } from "./endpoints";
import type { BlogPost, Holiday, PicsumImage, RandomUserResponse, WeatherResponse } from "../types/models";

export async function getTeam() {
  const { data } = await http.get<RandomUserResponse>(endpoints.team, {
    params: { results: 6, nat: "es" },
  });
  return data.results;
}

export async function getGallery() {
  const { data } = await http.get<PicsumImage[]>(endpoints.gallery, {
    params: { page: 1, limit: 12 },
  });
  return data;
}

export async function getBlog() {
  const { data } = await http.get<BlogPost[]>(endpoints.blog, {
    params: { _limit: 8 },
  });
  return data;
}

export async function getWeatherMadrid() {
  const { data } = await http.get<WeatherResponse>(endpoints.weather, {
    params: {
      latitude: 40.4168,
      longitude: -3.7038,
      current: "temperature_2m,wind_speed_10m",
      hourly: "temperature_2m",
      timezone: "Europe/Madrid",
    },
  });
  return data;
}

export async function getHolidaysSpain2025() {
  const { data } = await http.get<Holiday[]>(`${endpoints.holidays}/2025/ES`);
  return data;
}
