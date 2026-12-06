import assert from "node:assert/strict";
import { showsPastFallback, splitWorkshops } from "../lib/workshop-schedule.ts";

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
// The hardcoded Dublin Hacx fallback shows only when the CMS has no past events:
// never above a newer CMS event, and never twice once editors add it themselves.
const pastOf = (items) => splitWorkshops(items, Date.parse("2026-12-06T00:00:00Z")).past;
assert.equal(showsPastFallback(pastOf([])), true);
assert.equal(showsPastFallback(pastOf([{ ...event, _id: "newer", title: "Newer event", date: "2026-11-30T04:30:00Z" }])), false);
assert.equal(showsPastFallback(pastOf([{ ...event, _id: "dublin", title: "Dublin Hacx", city: "Dublin", status: "past" }])), false);
console.log("Workshop schedule checks passed.");
