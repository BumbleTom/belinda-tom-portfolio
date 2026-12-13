import { siteConfig } from "@/site-config";

export type ContactFormValues = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

export function createContactMailto(values: ContactFormValues): string {
  const name = values.name.trim();
  const subject = `${values.topic.trim()} — ${name}`;
  const body = `${values.message.trim()}\n\nName: ${name}\nEmail: ${values.email.trim()}`;

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}