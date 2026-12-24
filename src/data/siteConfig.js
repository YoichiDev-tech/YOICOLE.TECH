// Central contact and identity details used across the site.
// Anything left empty is hidden, so nothing placeholder-like is ever shown.
const siteConfig = {
  email: "hello@yoicole.tech",

  // WhatsApp number in international format, digits only, no "+" or spaces.
  // Example formats: "234XXXXXXXXXX" (Nigeria) or "44XXXXXXXXXX" (UK).
  // Leave empty to hide every WhatsApp button.
  whatsappNumber: "",

  // Shown in the About section once `name` is filled in.
  founder: {
    name: "",
    role: "Founder & developer",
    bio: "",
    // Path to a photo in /public, e.g. "/founder.jpg". Optional.
    photo: "",
  },
};

export function mailtoLink(subject, body = "") {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${siteConfig.email}?${params.toString().replace(/\+/g, "%20")}`;
}

export function whatsappLink(message = "") {
  if (!siteConfig.whatsappNumber) return "";
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${siteConfig.whatsappNumber}${text}`;
}

export const foundingPartnerEmailBody = [
  "Business name:",
  "Country (Nigeria / UK):",
  "What your business does:",
  "The problem you would like to solve:",
  "How you handle it today:",
  "",
].join("\n");

export default siteConfig;
