import type { ValidationError } from './ValidationError'


export type CarrierJSON = {
  id: number
  name: string
  phone: string
  coverage: string
  status: string
  statusDescription: string
}

const PHONE_REGEX = /^\+?[\d\s()-]{6,20}$/

export class Carrier {
  id = 0
  name = ''
  phone = ''
  coverage = ''
  status = 'ACTIVE'
  statusDescription = ''

  static fromJson(json: CarrierJSON): Carrier {
    return Object.assign(new Carrier(), json)
  }

  toJSON(): CarrierJSON {
    return {
      id: this.id,
      name: this.name.trim(),
      phone: this.phone.trim(),
      coverage: this.coverage.trim(),
      status: this.status,
      statusDescription: this.statusDescription,
    }
  }

  isActive() {
    return this.status === 'ACTIVE'
  }

  validate(): ValidationError[] {
    const errors: ValidationError[] = []
    if (!this.name.trim()) {
      errors.push({ field: 'name', message: 'Ingresá el nombre' })
    }
    if (!this.phone.trim()) {
      errors.push({ field: 'phone', message: 'Ingresá el teléfono' })
    } else if (!PHONE_REGEX.test(this.phone.trim())) {
      errors.push({ field: 'phone', message: 'Ingresá un teléfono válido' })
    }
    if (!this.coverage.trim()) {
      errors.push({ field: 'coverage', message: 'Ingresá la cobertura' })
    }
    return errors
  }

}









