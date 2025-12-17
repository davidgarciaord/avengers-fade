export type RandomUserResponse = {
  results: Array<{
    name: { first: string; last: string };
    picture: { large: string };
    email: string;
  }>;
};

export type PicsumImage = {
  id: string;
  author: string;
  download_url: string;
};

export type BlogPost = {
  id: number;
  title: string;
  body: string;
};

export type WeatherResponse = {
  current: {
    temperature_2m: number;
    wind_speed_10m: number;
  };
};

export type Holiday = {
  date: string;
  localName: string;
  name: string;
};
