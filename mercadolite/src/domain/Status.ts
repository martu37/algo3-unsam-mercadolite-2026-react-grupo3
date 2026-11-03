export type StatusJSON = { value: string; description: string }

export class Status {
  value = ''
  description = ''

  static fromJson(json: StatusJSON): Status {
    return Object.assign(new Status(), json)
  }
}