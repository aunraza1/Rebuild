export const whatsapp = 'https://wa.me/923232970705';
export const phone = '+923232970705';

export function inquiryUrl(subject: string): string {
  return `${whatsapp}?text=${encodeURIComponent(`Hi Rebuild, I would like to discuss ${subject}.`)}`;
}
