import { http } from "./http";

export type Barber = {
  id: number;
  name: string;
  role: string;
  image: string;
};

const BASE = "http://localhost:3001/barbers";

export async function getBarbers() {
  const { data } = await http.get<Barber[]>(BASE);
  return data;
}
