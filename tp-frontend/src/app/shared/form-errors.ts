import { FormGroup, ValidationErrors } from '@angular/forms';

export function getFormErrors(form: FormGroup): string[] {
  const errors: string[] = [];
  const collect = (validationErrors: ValidationErrors | null) => {
    if (validationErrors != null) {
      Object.keys(validationErrors).forEach(keyError => {
        errors.push(keyError);
      });
    }
  };
  Object.values(form.controls).forEach(control => collect(control.errors));
  collect(form.errors);
  return errors;
}
