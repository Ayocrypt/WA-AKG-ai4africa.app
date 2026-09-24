export const AI4AFRICA_APP_URL =
  process.env.NEXT_PUBLIC_AI4AFRICA_APP_URL || "https://whatsapp.ai4africa.app";

export const AI4AFRICA_AGENT_CTA_URL = `${AI4AFRICA_APP_URL.replace(/\/$/, "")}/register`;
