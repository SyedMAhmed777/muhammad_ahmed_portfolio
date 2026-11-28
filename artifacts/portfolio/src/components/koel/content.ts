export interface DemoMessage {
  from: "patient" | "koel";
  text: string;
}

export interface ScheduleRow {
  time: string;
  token: string;
  name: string;
  type: string;
  doctor: string;
  chip?: string;
  chipIcon?: "check" | "clock" | "flag" | "move";
  hot?: boolean;
}

export interface Scenario {
  label: string;
  channel: string;
  person: string;
  channelType: "sms" | "web" | "phone";
  messages: DemoMessage[];
  source?: { title: string; note: string };
  rows: ScheduleRow[];
}

export const SCENARIOS: Scenario[] = [
  {
    label: "Book a visit",
    channel: "SMS",
    person: "Amna K.",
    channelType: "sms",
    messages: [
      { from: "patient", text: "Hi, do you have anything this week for a dental cleaning? Mornings work best." },
      { from: "koel", text: "Hi Amna. Dr. Rahman has Thursday 9:30 am or Friday 10:15 am. Which suits you?" },
      { from: "patient", text: "Thursday please." },
      { from: "koel", text: "Done. Thursday 9:30 am with Dr. Rahman. I'll text you a reminder the day before." },
    ],
    rows: [
      { time: "9:00", token: "Token 12", name: "Omar F.", type: "Check-up", doctor: "Dr. Idris" },
      { time: "9:30", token: "Token 14", name: "Amna K.", type: "Cleaning", doctor: "Dr. Rahman", chip: "Booked by Koel", chipIcon: "check", hot: true },
      { time: "10:15", token: "Token 15", name: "Lena P.", type: "Follow-up", doctor: "Dr. Rahman" },
      { time: "11:00", token: "Token 16", name: "Yusuf A.", type: "Physio", doctor: "Dr. Idris" },
    ],
  },
  {
    label: "Reschedule",
    channel: "SMS",
    person: "Bilal S.",
    channelType: "sms",
    messages: [
      { from: "patient", text: "I need to move my Tuesday appointment, something came up at work." },
      { from: "koel", text: "No problem. I can offer Wednesday 4:00 pm or Thursday 1:30 pm with the same doctor." },
      { from: "patient", text: "Wednesday at 4." },
      { from: "koel", text: "Moved. I've released your Tuesday slot and offered it to the waitlist." },
    ],
    rows: [
      { time: "Tue 2:00", token: "Token 18", name: "Maha R.", type: "Filling", doctor: "Dr. Rahman", chip: "Filled from waitlist", chipIcon: "move", hot: true },
      { time: "Wed 4:00", token: "Token 19", name: "Bilal S.", type: "Filling", doctor: "Dr. Rahman", chip: "Moved by Koel", chipIcon: "move", hot: true },
      { time: "Thu 1:30", token: "Token 20", name: "Open slot", type: "Available", doctor: "Dr. Rahman" },
    ],
  },
  {
    label: "Insurance question",
    channel: "Web chat",
    person: "Sara M.",
    channelType: "web",
    messages: [
      { from: "patient", text: "Do you accept Allied Health plans for physiotherapy?" },
      { from: "koel", text: "Yes, Allied Health Standard and Plus are both accepted for physiotherapy. You'll need a referral letter for the first visit." },
      { from: "patient", text: "Great, can I book?" },
      { from: "koel", text: "Of course. I have Monday 11:00 am. Shall I hold it while you upload the referral?" },
    ],
    source: { title: "Source", note: "Clinic insurance policy, updated 12 Mar" },
    rows: [
      { time: "9:30", token: "Token 14", name: "Amna K.", type: "Cleaning", doctor: "Dr. Rahman" },
      { time: "11:00", token: "Token 17", name: "Sara M.", type: "Physio", doctor: "Dr. Idris", chip: "Held for 15 min", chipIcon: "clock", hot: true },
      { time: "11:45", token: "Token 21", name: "Open slot", type: "Available", doctor: "Dr. Idris" },
    ],
  },
  {
    label: "After-hours call",
    channel: "Phone",
    person: "11:42 pm",
    channelType: "phone",
    messages: [
      { from: "patient", text: "My son has a toothache that's getting worse. Is anyone available tomorrow?" },
      { from: "koel", text: "I'm sorry to hear that. There's an urgent slot at 8:15 am tomorrow with Dr. Rahman. Should I book it for him?" },
      { from: "patient", text: "Yes please." },
      { from: "koel", text: "Booked. If the pain becomes severe overnight, please call the emergency line in your confirmation text." },
    ],
    rows: [
      { time: "8:15", token: "Token 11", name: "Urgent visit", type: "Toothache", doctor: "Dr. Rahman", chip: "Flagged for morning huddle", chipIcon: "flag", hot: true },
      { time: "9:00", token: "Token 12", name: "Omar F.", type: "Check-up", doctor: "Dr. Idris" },
      { time: "9:30", token: "Token 15", name: "Amna K.", type: "Cleaning", doctor: "Dr. Rahman" },
    ],
  },
];

export interface InboxMessage {
  who: string;
  role?: string;
  time: string;
  text: string;
  ai?: boolean;
}

export interface InboxCard {
  title: string;
  messages: InboxMessage[];
}

export const INBOX_CARDS: InboxCard[] = [
  {
    title: "Front desk",
    messages: [
      { who: "Koel", time: "9:00", ai: true, text: "Morning summary: 6 visits booked overnight, 2 reschedules, 1 urgent case at 8:15." },
      { who: "Hina", role: "Reception", time: "9:04", text: "Thanks. Keep the 12:30 gap free, Dr. Rahman has a call." },
      { who: "Koel", time: "9:04", ai: true, text: "Blocked 12:30 to 1:00. I'll offer 1:15 onward instead." },
    ],
  },
  {
    title: "Billing",
    messages: [
      { who: "Koel", time: "10:12", ai: true, text: "Sara M. asked for an itemised receipt for her physio visits. Draft is ready." },
      { who: "Omar", role: "Billing", time: "10:15", text: "Looks right, send it." },
      { who: "Koel", time: "10:15", ai: true, text: "Sent, and filed under her record." },
    ],
  },
  {
    title: "Nursing",
    messages: [
      { who: "Koel", time: "11:20", ai: true, text: "A patient reports swelling two days after an extraction. I have not given advice." },
      { who: "Nurse Aisha", role: "Nursing", time: "11:23", text: "I'll call her now." },
      { who: "Koel", time: "11:23", ai: true, text: "Marked as handled by Aisha. I've paused my replies on this thread." },
    ],
  },
  {
    title: "Waitlist",
    messages: [
      { who: "Koel", time: "2:02", ai: true, text: "Tuesday 2:00 pm just opened. Three patients are waiting for an afternoon slot." },
      { who: "Hina", role: "Reception", time: "2:05", text: "Offer it in waitlist order." },
      { who: "Koel", time: "2:05", ai: true, text: "Offered to Bilal S. first. He has 20 minutes to confirm." },
    ],
  },
];

export interface RulePill {
  label: string;
  text: string;
  fresh?: boolean;
}

export const RULES: RulePill[] = [
  { label: "Escalation", text: "Billing disputes go to Omar" },
  { label: "Tone", text: "Friendly, short, no jargon" },
  { label: "Hours", text: "No bookings after 6 pm on Fridays" },
  { label: "Policy", text: "First visits are 40 minutes", fresh: true },
];

export const COMPOSER_NOTE = "New patients need a 40 minute first visit.";

export const PRIVACY_ITEMS = [
  { title: "Role-based access", text: "Staff see only what their role allows." },
  { title: "Full audit trail", text: "Every reply and booking is logged and reviewable." },
  { title: "No clinical advice", text: "Medical questions are always routed to a person." },
  { title: "Your data stays yours", text: "Conversations are never used to train shared models." },
];

export const BENEFITS = [
  {
    title: "Every channel, one voice",
    text: "Phone, SMS, web chat and email are answered the same way, in the tone your clinic already uses.",
  },
  {
    title: "Books, not just replies",
    text: "Koel checks real availability, confirms the visit and sends reminders without a staff member touching it.",
  },
  {
    title: "Hands off when it matters",
    text: "Clinical questions and upset patients go straight to your team, with the full conversation attached.",
  },
];

export const CONNECTIONS = [
  { icon: "Calendar", name: "Calendar" },
  { icon: "Phone", name: "Phone line" },
  { icon: "MessageSquare", name: "SMS" },
  { icon: "Globe", name: "Web chat" },
  { icon: "Mail", name: "Email" },
  { icon: "FileText", name: "Patient records" },
  { icon: "CreditCard", name: "Payments" },
  { icon: "Bell", name: "Reminders" },
] as const;

export const ROLES = [
  { id: "reception", label: "Reception", statLabel: "Sample day", stat: "4 of 5", statCaption: "conversations closed without staff, in this sample day" },
  { id: "manager", label: "Practice manager", statLabel: "This week", stat: "38", statCaption: "visits booked outside opening hours this week (sample data)" },
  { id: "clinicians", label: "Clinicians", statLabel: "Tomorrow morning", stat: "8:15", statCaption: "first urgent case, already on the schedule" },
  { id: "patients", label: "Patients", statLabel: "In this demo", stat: "22 sec", statCaption: "typical time to a first reply in this demo" },
] as const;

export type RoleId = (typeof ROLES)[number]["id"];
