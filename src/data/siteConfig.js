// Central contact and identity details used across the site.
// Anything left empty is hidden, so nothing placeholder-like is ever shown.
const siteConfig = {
  email: "hello@yoicole.tech",

  // WhatsApp number in international format, digits only, no "+" or spaces.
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
  "Singapore business location:",
  "Business name:",
  "Industry:",
  "Team size (or solo operator):",
  "What your business does:",
  "The operational problem you want to solve:",
  "How you handle it today and which tools are involved:",
  "What a useful outcome would look like:",
  "Can you provide short written feedback at agreed checkpoints during and after the pilot?",
  "",
].join("\n");

export default siteConfig;
