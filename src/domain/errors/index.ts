export class DomainError extends Error { constructor(message: string) { super(message); this.name = new.target.name; } }
export class InvalidEnrollmentError extends DomainError {}
export class DuplicateEnrollmentError extends DomainError { constructor(public readonly enrollment: string) { super(`Matrícula ${enrollment} já cadastrada.`); } }
export class SectorNotFoundError extends DomainError { constructor(public readonly sector: string) { super(`Setor ${sector} não cadastrado.`); } }
