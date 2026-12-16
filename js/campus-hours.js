// Weekly campus hours by API location id, Sunday first; null means closed.
// These are the hours listed on the home page. The API only stores one
// opening and closing time per location, so the planner applies both.

const building = ["06:00", "23:30"];
const library = [
  null,
  ...Array(4).fill(["07:00", "23:30"]),
  ["07:00", "21:00"],
  ["09:00", "21:00"],
];
const buildingWeek = [null, ...Array(6).fill(building)];

const weeklyHours = {
  1: library,
  2: library,
  3: buildingWeek,
  4: buildingWeek,
  5: [
    null,
    ["09:00", "18:30"],
    ...Array(3).fill(["09:00", "21:00"]),
    ["09:00", "18:30"],
    ["11:00", "16:00"],
  ],
};

// Returns { open, close } for a location on a date, or null if it is closed.
export function hoursOn(location, isoDate) {
  let open = location.open_time;
  let close = location.close_time;
  const week = weeklyHours[location.id];

  if (week && isoDate) {
    const [year, month, day] = isoDate.split("-").map(Number);
    const hours = week[new Date(year, month - 1, day).getDay()];
    if (!hours) return null;
    // "HH:MM" strings sort in time order.
    if (hours[0] > open) open = hours[0];
    if (hours[1] < close) close = hours[1];
  }
  return { open, close };
}
