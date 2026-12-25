// One time of day. For the full effect every moment should show the same view in different light
export type Moment = {
  id: string;
  label: string;
  time: string;
  title: string;
  note: string;
  image: string;
  alt: string;
};

export type Room = {
  id: string;
  name: string;
  view: string;
  description: string;
  image: string;
  alt: string;
  // Price per night in USD
  price: number;
  size: string;
  maxGuests: number;
};
