import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Parse a backend date or local date-time string without UTC midnight drift.
 * Date-only ISO strings (`YYYY-MM-DD`) are interpreted as local calendar dates.
 */
export function parseLocalDate(dateString: string): Date {
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString.trim())
  if (dateOnlyMatch) {
    const [, year, month, day] = dateOnlyMatch
    return new Date(Number(year), Number(month) - 1, Number(day))
  }
  return new Date(dateString)
}

export function formatLocalDate(
  dateString?: string,
  options: Intl.DateTimeFormatOptions = { year: "numeric", month: "short", day: "numeric" },
  locale = "es-ES"
): string {
  if (!dateString) return "No especificado"
  const parsed = parseLocalDate(dateString)
  if (Number.isNaN(parsed.getTime())) return "Fecha inválida"
  return parsed.toLocaleDateString(locale, options)
}

const APPOINTMENT_TYPE_LABELS: Record<string, string> = {
  PRIMERA_CONSULTA: "Primera consulta",
  CONSULTA_SEGUIMIENTO: "Consulta de seguimiento",
  REVISION_TRATAMIENTO: "Revisión de tratamiento",
  REVISION_EXAMENES: "Revisión de exámenes",
  CONSULTA_URGENCIA: "Consulta de urgencia",
  CONSULTA_POST_OPERATORIA: "Consulta post-operatoria",
  SESION_QUIMIOTERAPIA: "Sesión de quimioterapia",
  EXAMENES_LABORATORIO: "Exámenes de laboratorio",
  CONSULTA_NUTRICION: "Consulta nutricional",
  CONSULTA_PSICOLOGICA: "Consulta psicológica",
  CONSULTA_DOLOR: "Consulta de manejo del dolor",
  CONSULTA_GENERAL: "Consulta general",
  OTRO: "Otro",
}

export function formatAppointmentType(type?: string): string {
  if (!type) return "Consulta"
  return APPOINTMENT_TYPE_LABELS[type.toUpperCase()] ?? type.toLowerCase().replaceAll("_", " ")
}

const APPOINTMENT_STATUS_LABELS: Record<string, string> = {
  SCHEDULED: "Programada",
  PROGRAMADA: "Programada",
  CONFIRMED: "Confirmada",
  CONFIRMADA: "Confirmada",
  IN_PROGRESS: "En curso",
  COMPLETED: "Completada",
  COMPLETADA: "Completada",
  CANCELLED: "Cancelada",
  CANCELADA: "Cancelada",
  NO_SHOW: "No asistió",
  RESCHEDULED: "Reprogramada",
}

export function formatAppointmentStatus(status?: string): string {
  if (!status) return "N/A"
  return APPOINTMENT_STATUS_LABELS[status.toUpperCase()] ?? status
}

const TREATMENT_TYPE_LABELS: Record<string, string> = {
  CHEMOTHERAPY: "Quimioterapia",
  RADIOTHERAPY: "Radioterapia",
  IMMUNOTHERAPY: "Inmunoterapia",
  SURGERY: "Cirugía",
  HORMONE_THERAPY: "Terapia Hormonal",
  TARGETED_THERAPY: "Terapia Dirigida",
  STEM_CELL_TRANSPLANT: "Trasplante de Células Madre",
}

export function formatTreatmentType(type?: string): string {
  if (!type) return "Tratamiento"
  return TREATMENT_TYPE_LABELS[type.toUpperCase()] ?? type
}

const TREATMENT_STATUS_LABELS: Record<string, string> = {
  ACTIVE: "Activo",
  ACTIVO: "Activo",
  PAUSED: "Pausado",
  PAUSADO: "Pausado",
  COMPLETED: "Completado",
  COMPLETADO: "Completado",
  SUSPENDED: "Suspendido",
  SUSPENDIDO: "Suspendido",
  CANCELLED: "Cancelado",
  CANCELADO: "Cancelado",
}

export function formatTreatmentStatus(status?: string): string {
  if (!status) return "N/A"
  return TREATMENT_STATUS_LABELS[status.toUpperCase()] ?? status
}

const SYMPTOM_SEVERITY_LABELS: Record<string, string> = {
  MILD: "Leve",
  LEVE: "Leve",
  MODERATE: "Moderada",
  MODERADO: "Moderada",
  MODERADA: "Moderada",
  SEVERE: "Severa",
  SEVERO: "Severa",
  SEVERA: "Severa",
  CRITICAL: "Muy severa",
  CRÍTICO: "Crítica",
  CRITICO: "Crítica",
}

export function formatSymptomSeverity(severity?: string): string {
  if (!severity) return "N/A"
  return SYMPTOM_SEVERITY_LABELS[severity.toUpperCase()] ?? severity
}

export function pluralize(count: number, singular: string, plural: string): string {
  return count === 1 ? singular : plural
}
