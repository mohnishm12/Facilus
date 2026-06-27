import { z } from "zod";

/** Honeypot field — must stay empty (bots fill it). */
const honeypot = z.string().max(0).optional();

export const newsletterSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  company: honeypot,
});
export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Please enter your name")
    .max(80, "That name is a little long"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  phone: z
    .string()
    .min(7, "Enter a valid phone number")
    .max(20, "Enter a valid phone number")
    .regex(/^[+\d][\d\s()-]+$/, "Enter a valid phone number"),
  organization: z.string().max(120).optional().or(z.literal("")),
  service: z.string().optional().or(z.literal("")),
  propertyType: z.string().optional().or(z.literal("")),
  message: z
    .string()
    .min(10, "Tell us a little more (10+ characters)")
    .max(2000, "Please keep it under 2000 characters"),
  consent: z.literal(true, {
    message: "Please accept the privacy policy to continue",
  }),
  company: honeypot, // honeypot
});
export type ContactValues = z.infer<typeof contactSchema>;

export const careerSchema = z.object({
  name: z.string().min(2, "Please enter your name").max(80),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  phone: z
    .string()
    .min(7, "Enter a valid phone number")
    .max(20)
    .regex(/^[+\d][\d\s()-]+$/, "Enter a valid phone number"),
  role: z.string().min(2, "Which role are you applying for?"),
  experience: z.string().optional().or(z.literal("")),
  message: z.string().max(2000).optional().or(z.literal("")),
  company: honeypot,
});
export type CareerValues = z.infer<typeof careerSchema>;
