// REFUND & CANCELLATION RULES — fill these ONLY with the business's real rules.
// Every value left as null is not shown on the page. Do not guess numbers.
//
// Examples of the format (not real values):
//   advance: "25% of the package cost to confirm the booking"
//   cancellation: ["30 or more days before travel: 10% of the package cost", "15–29 days: 25%", "0–14 days: 50%"]
//   refundDays: "7"   (working days)
export const REFUND_RULES = {
  advance: null,
  cancellation: null, // array of strings
  refundDays: null,
  weather: null, // weather, road closure or natural disruption
  dateChange: null,
};

export const POLICY_UPDATED = "15 December 2026";

// How long enquiry details are kept (supplied by the business).
export const ENQUIRY_RETENTION = "12 months";
