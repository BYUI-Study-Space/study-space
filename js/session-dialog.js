// Modal dialog with a session's details, shared by the home page and
// the Session Planner. Escape, Close, or a backdrop click close it.

const dialog = document.querySelector("#confirmation");
const heading = document.querySelector("#confirmation-heading");
const summary = document.querySelector("#confirmation-summary");

export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [
    hours && `${hours} hour${hours === 1 ? "" : "s"}`,
    rest && `${rest} minutes`,
  ].filter(Boolean).join(" ");
}

export function showSession(session) {
  const rows = [
    ["Name", session.student_name],
    ["Location", session.location_name],
    ["Date", formatDate(session.date)],
    ["Time", `${session.start_time}–${session.end_time}`],
    ["Duration", formatDuration(session.duration_minutes)],
    [
      "Type",
      session.session_type === "group" ? `Group of ${session.group_size}` : "Individual",
    ],
    ["Notes", session.notes || "None"],
  ];

  summary.replaceChildren(
    ...rows.flatMap(([term, value]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = term;
      dd.textContent = value;
      return [dt, dd];
    })
  );

  if (!dialog.open) {
    dialog.showModal();
  }
  heading.focus();
}

export function closeSession() {
  if (dialog.open) {
    dialog.close();
  }
}

document.querySelector("#confirmation-close").addEventListener("click", closeSession);
dialog.addEventListener("click", (event) => {
  // The dialog itself is only the target when the backdrop is clicked.
  if (event.target === dialog) {
    closeSession();
  }
});
