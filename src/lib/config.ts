export const brand = {
  name: "Replica",
  tagline: "All your conversations. One inbox.",
  description: "Connect your website, phone, and email. Let AI handle the routine. You handle what matters.",
  // App dashboard URL (locust2 whitelabel)
  appUrl: "https://app.replica.chat",
  // Locust API backend
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "https://bot.messagesimproved.com",
  settingsApiUrl: process.env.NEXT_PUBLIC_SETTINGS_API_URL || "https://botsettings.messagesimproved.com",
};

export const theme = {
  // Primary color for buttons, links, accents
  primary: "#1a1a1a",
  primaryForeground: "#ffffff",
  // Can add more theme tokens here as needed:
  // secondary, muted, destructive, border, etc.
};

export const features = [
  {
    title: "Unified Inbox",
    description: "Web chat, SMS, and email in one place. Never miss a message.",
    icon: "Inbox" as const,
  },
  {
    title: "AI Autopilot",
    description: "Train an AI that sounds like you. It handles FAQs while you sleep.",
    icon: "Bot" as const,
  },
  {
    title: "Connect Anything",
    description: "Website widget, phone number, email. Add channels in minutes.",
    icon: "Cable" as const,
  },
];

export const channels = [
  { name: "Website", icon: "Globe", desc: "Chat widget for your site" },
  { name: "SMS", icon: "Smartphone", desc: "Text messaging via your number" },
  { name: "Email", icon: "Mail", desc: "Email forwarding to your inbox" },
];

export const pricing = {
  free: {
    price: 0,
    features: [
      "Unlimited conversations",
      "1 channel (web, SMS, or email)",
      "AI autoresponse",
      "Mobile notifications",
    ],
  },
};
