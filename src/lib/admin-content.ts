import { z } from "zod";
import type { Section } from "./portfolio-content";

export type FieldSpec = { key: string; label: string; kind?: "long" | "list" | "file" | "email" | "url"; required?: boolean };
export const sectionNames: Record<Section, string> = {
  profile: "Perfil", contact: "Contacto público", education: "Formación", experience: "Experiencia",
  skills: "Habilidades", technologies: "Tecnologías", interests: "Intereses", projects: "Proyectos",
};
const f = (key: string, label: string, required = true, kind?: FieldSpec["kind"]): FieldSpec => ({ key, label, required, ...(kind ? { kind } : {}) });
export const fields: Record<Section, FieldSpec[]> = {
  profile: [f("name", "Nombre"), f("initials", "Iniciales"), f("title", "Título profesional"), f("intro", "Descripción", true, "long"), f("photo", "Fotografía", false, "file"), f("cvUrl", "CV", false, "file"), f("primaryCta", "Texto del enlace a proyectos", false), f("secondaryCta", "Texto del enlace a contacto", false)],
  contact: [f("email", "Correo electrónico", true, "email"), f("linkedin", "LinkedIn", false, "url"), f("github", "GitHub", false, "url"), f("location", "Ubicación", false), f("availability", "Disponibilidad", true, "long")],
  education: [f("type", "Tipo de formación"), f("name", "Carrera o curso"), f("institution", "Institución"), f("period", "Periodo"), f("description", "Descripción", true, "long")],
  experience: [f("role", "Puesto"), f("org", "Institución o empresa"), f("period", "Periodo"), f("items", "Descripción", true, "list")],
  skills: [f("name", "Nombre"), f("category", "Categoría", false), f("level", "Nivel", false)],
  technologies: [f("name", "Nombre"), f("key", "Icono"), f("category", "Categoría", false), f("level", "Nivel", false)],
  interests: [f("title", "Interés"), f("text", "Descripción", true, "long")],
  projects: [f("name", "Nombre"), f("description", "Descripción", true, "long"), f("image", "Imagen", false, "file"), f("tech", "Tecnologías", true, "list"), f("github", "GitHub", false, "url"), f("demo", "Demostración", false, "url"), f("category", "Categoría", false)],
};
export const iconNames: Record<string, string> = { html: "HTML", css: "CSS", js: "JavaScript", bootstrap: "Bootstrap", ai: "IA", android: "Android Studio", mysql: "MySQL", mongodb: "MongoDB", python: "Python", powerbi: "Power BI", excel: "Excel", git: "Git", code: "Código" };
export const mediaLimit = 5 * 1024 * 1024;
export function validateMedia(file: Pick<File, "size" | "type">, pdf: boolean) {
  if (file.size > mediaLimit) throw new Error("El archivo no debe superar 5 MB.");
  if (!(pdf ? ["application/pdf"] : ["image/jpeg", "image/png", "image/webp"]).includes(file.type)) throw new Error(pdf ? "Selecciona un PDF." : "Selecciona una imagen JPG, PNG o WebP.");
}
export function validateContent(section: Section, data: Record<string, string | string[]>) {
  for (const field of fields[section]) {
    const value = data[field.key];
    if (field.kind === "list") {
      z.array(z.string().trim().min(1).max(10000)).max(100).parse(value);
    } else {
      let schema = z.string().max(10000);
      if (field.required) schema = schema.trim().min(1, `Completa ${field.label.toLowerCase()}.`);
      schema.parse(value ?? "");
      if (value && field.kind === "url" && !/^https?:\/\/[^\s]+$/.test(String(value))) throw new Error(`Revisa el enlace de ${field.label}.`);
      if (value && field.kind === "email") z.email("Escribe un correo válido.").parse(value);
    }
  }
  return data;
}