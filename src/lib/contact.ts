import { z } from "zod";

// Same limits as the database function that saves messages.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Escribe tu nombre").max(100, "Máximo 100 caracteres"),
  email: z.string().trim().min(1, "Escribe tu correo").max(255, "Máximo 255 caracteres").email("Escribe un correo válido"),
  subject: z.string().trim().min(1, "Escribe un asunto").max(200, "Máximo 200 caracteres"),
  message: z.string().trim().min(1, "Escribe tu mensaje").max(5000, "Máximo 5000 caracteres"),
});

export type ContactInput = z.infer<typeof contactSchema>;
