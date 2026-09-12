// TODO: replace with a real Calendly (or similar) scheduling link once set up.
export const CALENDLY_URL = "";

export function bookingHref() {
  return CALENDLY_URL || "#contact";
}
