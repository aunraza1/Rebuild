export const whatsapp = 'https://wa.me/923232970705';
export const phone = '+923232970705';
export const phoneDisplay = '0323 2970705';
export const serviceArea = 'Bahria Town Karachi';

export function inquiryUrl(subject: string): string {
  return whatsappMessageUrl(`Hi Rebuild, I would like to discuss ${subject}.`);
}

export function whatsappMessageUrl(message: string): string {
  return `${whatsapp}?text=${encodeURIComponent(message)}`;
}
