const ALLOWED_LOCAL_SLOTS = new Set([
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
]);

export type MeetingSlotValidation =
  | { valid: true }
  | { valid: false; reason: "invalid_date" | "past_date" | "invalid_timezone" | "invalid_slot" };

/** Validate the submitted instant against the same local slots shown in the calendar. */
export function validateMeetingSlot(
  dateTime: string,
  timeZone: string,
  now = Date.now(),
): MeetingSlotValidation {
  const meetingDate = new Date(dateTime);
  if (Number.isNaN(meetingDate.getTime())) return { valid: false, reason: "invalid_date" };
  if (meetingDate.getTime() <= now) return { valid: false, reason: "past_date" };
  if (meetingDate.getUTCSeconds() !== 0 || meetingDate.getUTCMilliseconds() !== 0) {
    return { valid: false, reason: "invalid_slot" };
  }

  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(meetingDate);
    const hour = parts.find((part) => part.type === "hour")?.value;
    const minute = parts.find((part) => part.type === "minute")?.value;
    if (!hour || !minute) return { valid: false, reason: "invalid_slot" };
    if (!ALLOWED_LOCAL_SLOTS.has(`${hour}:${minute}`)) {
      return { valid: false, reason: "invalid_slot" };
    }
    return { valid: true };
  } catch {
    return { valid: false, reason: "invalid_timezone" };
  }
}

export function formatMeetingTime(dateTime: Date, timeZone: string): string {
  return `${new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(dateTime)} (${timeZone})`;
}
