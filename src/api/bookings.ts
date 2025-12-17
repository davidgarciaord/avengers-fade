import { http } from "./http";

export type Booking = {
  id: string;   
  name: string;
  phone: string;
  barberId: number;
  serviceId: string;
  date: string;
  time: string;
  createdAt: string;
};


const BASE = "http://localhost:3001/bookings";

export async function getBookings() {
  const { data } = await http.get<Booking[]>(BASE, {
    params: { _sort: "createdAt", _order: "desc" },
  });
  return data;
}

export async function createBooking(payload: Omit<Booking, "id">) {
  const { data } = await http.post<Booking>(BASE, payload);
  return data;
}

export async function getBookingById(id: string) {
  const { data } = await http.get<Booking>(`${BASE}/${encodeURIComponent(id)}`);
  return data;
}



