import { site } from "./site";

/** Opens WhatsApp with a message already written. */
export const whatsapp = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;
