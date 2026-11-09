export type ValidationError = { field: string; message: string }

export const getFieldError = (errors: ValidationError[], field: string) =>
  errors.find((error) => error.field === field)?.message