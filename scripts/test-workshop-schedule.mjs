import assert from "node:assert/strict";
import { splitWorkshops } from "../lib/workshop-schedule.ts";

const event = {
  _id: "event", title: "Workshop", city: "Delhi", date: "2026-12-05T04:30:00Z",
  description: "", status: "upcoming",
};
const counts = (items, time) => {
  const schedule = splitWorkshops(items, Date.parse(time));
  return [schedule.upcoming.length, schedule.past.length];
};

// A legacy workshop remains current during its start day, ending at midnight IST.
assert.deepEqual(counts([event], "2026-12-05T10:00:00Z"), [1, 0]);
assert.deepEqual(counts([event], "2026-12-05T18:30:00Z"), [0, 1]);
// An explicit end permits an event to span days; manual archival takes precedence.
assert.deepEqual(counts([{ ...event, endDate: "2026-12-06T04:30:00Z" }], "2026-12-05T20:00:00Z"), [1, 0]);
assert.deepEqual(counts([{ ...event, status: "past" }], "2026-12-04T00:00:00Z"), [0, 1]);
console.log("Workshop schedule checks passed.");
