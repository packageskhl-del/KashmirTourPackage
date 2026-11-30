// Shared lead validation — used by the enquiry form (client) and the API route (server).

export const TRAVELLER_OPTIONS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];
export const DAY_OPTIONS = ["3", "4", "5", "6", "7", "8", "9", "10+", "Not sure"];

const clean = (v, max = 120) =>
  String(v ?? "")
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

export function normalizePhone(raw) {
  let digits = String(raw ?? "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

function todayISO() {
  const d = new Date();
  // Compare in IST so the "past date" check matches what travellers see.
  const ist = new Date(d.getTime() + (330 + d.getTimezoneOffset()) * 60000);
  return ist.toISOString().slice(0, 10);
}

/**
 * @returns {{ ok: boolean, errors: Record<string,string>, data: object }}
 */
export function validateLead(input) {
  const errors = {};
  const data = {
    name: clean(input?.name, 80),
    phone: normalizePhone(input?.phone),
    travelDate: clean(input?.travelDate, 10),
    travellers: clean(input?.travellers, 4),
    days: clean(input?.days, 10),
    // Optional: destination or package chosen in the booking bar / package CTA.
    interest: clean(input?.interest, 80),
  };

  if (data.name.length < 2) errors.name = "Enter your full name.";
  else if (!/^[\p{L}][\p{L} .'-]*$/u.test(data.name)) errors.name = "Use letters only in your name.";

  if (!/^[6-9]\d{9}$/.test(data.phone)) errors.phone = "Enter a 10-digit Indian mobile number.";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.travelDate)) errors.travelDate = "Choose your travel date.";
  else if (data.travelDate < todayISO()) errors.travelDate = "Choose a date from today onwards.";

  if (!TRAVELLER_OPTIONS.includes(data.travellers)) errors.travellers = "Select the number of travellers.";
  if (!DAY_OPTIONS.includes(data.days)) errors.days = "Select the number of days.";

  return { ok: Object.keys(errors).length === 0, errors, data };
}
