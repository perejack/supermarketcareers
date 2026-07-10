export const SITE_PHONE_E164 = "254105575260";
export const SITE_PHONE_DISPLAY = "+254 105 575 260";
export const SITE_WHATSAPP_URL = `https://wa.me/${SITE_PHONE_E164}`;
export const SITE_APPLY_URL = "https://www.cleanshelfcareeropportunities.site/";

export const openApplyUrl = () => {
  window.open(SITE_APPLY_URL, "_blank", "noopener,noreferrer");
};
