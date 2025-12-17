const API = "http://localhost:3001";

export type Review = {
  id: number;
  bookingId: string; // e494
  rating: number;
  comment: string;
  createdAt: string;
};

export async function getReviews(): Promise<Review[]> {
  const res = await fetch(`${API}/reviews`);
  if (!res.ok) throw new Error("Error cargando reseñas");
  const data = await res.json();
  return data.sort((a: Review, b: Review) =>
    a.createdAt < b.createdAt ? 1 : -1
  );
}

export async function createReview(payload: Omit<Review, "id">) {
  const res = await fetch(`${API}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Error creando reseña");
  return res.json();
}


export async function bookingExists(bookingId: string): Promise<boolean> {
  const res = await fetch(`${API}/bookings/${bookingId}`);
  return res.ok;
}


export async function getReviewByBookingId(bookingId: string): Promise<Review[]> {
  const res = await fetch(`${API}/reviews?bookingId=${bookingId}`);
  if (!res.ok) return [];
  return res.json();
}