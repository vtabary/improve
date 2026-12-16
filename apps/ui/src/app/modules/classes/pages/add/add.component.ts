import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ClassesService } from '../../../database/public-api';

const labelMustBeUnique = (labels: string[]): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    return labels.some(
      (label) =>
        label
          .toUpperCase()
          .localeCompare((control.value || '').toUpperCase()) === 0
    )
      ? {
          labelMustBeUnique: { message: 'Label is already used' },
        }
      : null;
  };
};

@Component({
  selector: 'improve-classes-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AddComponent {
  private classes = inject(ClassesService);
  private router = inject(Router);

  /**
   * @internal
   */
  public form = new FormGroup({
    label: new FormControl<string | null>(null, [
      Validators.required,
      Validators.minLength(3),
      labelMustBeUnique(this.classes.list()),
    ]),
  });

  public onSubmit(): void {
    if (!this.form.valid) {
      return;
    }

    this.classes.add(this.form.value.label);
    this.router.navigateByUrl('/classes');
  }
}
