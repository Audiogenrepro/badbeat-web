import eventsData from "@/data/events.json";
import { Event } from "@/types";

const DAY = 24 * 60 * 60 * 1000;

// Shows drop off by themselves about a day after they start.
export function getUpcomingEvents(): Event[] {
  const cutoff = Date.now() - DAY;
  return (eventsData as Event[])
    .filter((e) => new Date(e.date).getTime() > cutoff)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}
