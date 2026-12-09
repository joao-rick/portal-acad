import { InvalidEnrollmentError } from "../errors/index.ts";
export function normalizeEnrollment(value: string): string { const result=value.trim(); if(!/^\d{7}$/.test(result)) throw new InvalidEnrollmentError("A matrícula deve conter exatamente sete dígitos."); return result; }
export function requiredText(value: string, label: string): string { const result=value.trim(); if(!result) throw new InvalidEnrollmentError(`${label} não pode ficar vazio.`); return result; }
export function normalizeCourse(value: string): string { return requiredText(value,"Curso").toUpperCase(); }
export function normalizeSector(value: string): string { return requiredText(value,"Setor").toUpperCase(); }
