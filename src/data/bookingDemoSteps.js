// Scripted steps for the animated booking demo (example data only).
// Each step builds on the previous ones; the component reveals state
// by comparing the current step index with these ids
export const DEMO_STEP = {
  REQUEST: 0,
  ADDED: 1,
  CONFIRMED: 2,
  DEPOSIT: 3,
  REMINDER: 4,
  DONE: 5,
};

export const bookingDemoSteps = [
  { id: DEMO_STEP.REQUEST, caption: "Request received", duration: 2600 },
  { id: DEMO_STEP.ADDED, caption: "Added to bookings", duration: 2400 },
  { id: DEMO_STEP.CONFIRMED, caption: "Confirmed", duration: 2400 },
  { id: DEMO_STEP.DEPOSIT, caption: "Deposit paid", duration: 2400 },
  { id: DEMO_STEP.REMINDER, caption: "Reminder sent", duration: 2400 },
  { id: DEMO_STEP.DONE, caption: "Day up to date", duration: 3600 },
];

export const demoBusiness = {
  name: "Studio Ada",
  type: "Hair salon",
  day: "Saturday",
};

// Fixed bookings already in the diary, in time order
// `isNew` marks the booking that arrives during the loop
export const demoBookings = [
  { time: "09:00", client: "Tolu", service: "Haircut", status: "Confirmed" },
  { time: "10:00", client: "Ada", service: "Braids", isNew: true },
  { time: "11:30", client: "Grace", service: "Nails", status: "Deposit paid" },
  { time: "14:00", client: "Sam", service: "Trim & style", status: "Confirmed" },
];

export const demoMessages = {
  incoming: {
    source: "WhatsApp",
    from: "Ada",
    text: "Hi! Can I book braids this Saturday at 10am?",
  },
  reply: "Booked ✓ Saturday 10:00. Pay the deposit here to secure your slot.",
  reminder: "Reminder: braids tomorrow at 10:00. See you then!",
};
