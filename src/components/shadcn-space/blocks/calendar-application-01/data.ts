import { addDays, format } from "date-fns";

export type Status = "booked" | "in-use" | "cleaning";

export type Room = { id: string; name: string; seats: number };

export type Booking = {
  id: string;
  roomId: string;
  /** yyyy-MM-dd */
  date: string;
  /** minutes from midnight */
  start: number;
  end: number;
  title: string;
  status: Status;
};

export type BookingDraft = Omit<Booking, "id"> & { id?: string };

export const DAY_START = 8 * 60;
export const DAY_END = 20 * 60;

export const ROOMS: Room[] = [
  { id: "aurora", name: "Aurora", seats: 12 },
  { id: "harbor", name: "Harbor", seats: 8 },
  { id: "summit", name: "Summit", seats: 20 },
  { id: "studio", name: "Studio", seats: 6 },
  { id: "garden", name: "Garden", seats: 4 },
];

export const STATUSES: { id: Status; label: string; dot: string; block: string }[] = [
  {
    id: "booked",
    label: "Booked",
    dot: "bg-sky-500",
    block: "border-sky-500 bg-sky-500/15 text-sky-900 dark:text-sky-100",
  },
  {
    id: "in-use",
    label: "In use",
    dot: "bg-emerald-500",
    block: "border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100",
  },
  {
    id: "cleaning",
    label: "Cleaning",
    dot: "bg-amber-500",
    block: "border-amber-500 bg-amber-500/20 text-amber-900 dark:text-amber-100",
  },
];

export const STATUS_MAP = Object.fromEntries(STATUSES.map((s) => [s.id, s])) as Record<
  Status,
  (typeof STATUSES)[number]
>;

export const formatMinutes = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
};

export const TIME_OPTIONS = Array.from(
  { length: (DAY_END - DAY_START) / 30 + 1 },
  (_, i) => DAY_START + i * 30,
);

// [dayOffset, room, startHour, endHour, title, status]
const SEEDS: [number, string, number, number, string, Status][] = [
  [0, "aurora", 9, 10.5, "Design review", "in-use"],
  [0, "aurora", 14, 15, "Sprint planning", "booked"],
  [0, "harbor", 8.5, 9.5, "Candidate interview", "booked"],
  [0, "harbor", 11, 12.5, "Client workshop", "booked"],
  [0, "summit", 10, 12, "Quarterly all hands", "in-use"],
  [0, "summit", 12, 13, "Room reset", "cleaning"],
  [0, "summit", 15, 17, "Product launch rehearsal", "booked"],
  [0, "studio", 13, 14.5, "Podcast recording", "booked"],
  [0, "garden", 9, 10, "1:1 with Leo", "booked"],
  [0, "garden", 16, 17, "Quick sync", "booked"],
  [1, "aurora", 10, 11.5, "Budget review", "booked"],
  [1, "harbor", 13, 15, "Partner demo", "booked"],
  [1, "summit", 9, 11, "Training session", "booked"],
  [1, "studio", 11, 12, "Photo shoot", "booked"],
  [-1, "aurora", 9, 10, "Retro", "booked"],
  [-1, "summit", 14, 16, "Town hall", "booked"],
];

export const buildBookings = (base: Date): Booking[] =>
  SEEDS.map(([offset, roomId, start, end, title, status], i) => ({
    id: `b-${i}`,
    roomId,
    date: format(addDays(base, offset), "yyyy-MM-dd"),
    start: start * 60,
    end: end * 60,
    title,
    status,
  }));
