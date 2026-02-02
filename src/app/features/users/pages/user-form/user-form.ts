import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { UsersService } from '../../services/users.service';
import { User } from '../../models/user.model';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatButtonModule,
    MatSnackBarModule,
  ],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm {
  isEdit = false;
  private id: string | null = null;
  submitted = false;
  saving = false;

  form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    role: new FormControl<'admin' | 'manager' | 'user'>('user', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    active: new FormControl(true, { nonNullable: true }),
  });

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private usersService: UsersService,
    private snackbar: MatSnackBar,
  ) {
    this.id = this.route.snapshot.paramMap.get('id');

    if (this.id) {
      this.isEdit = true;

      this.usersService.getById(this.id).subscribe((u) => {
        this.form.patchValue({
          name: u.name,
          email: u.email,
          role: u.role,
          active: u.active,
        });
      });
    }
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const payload: User = this.form.getRawValue();

    const isUpdate = this.isEdit && this.id;

    const req$ = isUpdate
      ? this.usersService.update(this.id!, payload)
      : this.usersService.create(payload);

    req$.subscribe({
      next: () => {
        this.saving = false;

        this.snackbar.open(
          isUpdate ? 'User updated successfully' : 'User created successfully',
          'OK',
          { duration: 2500, horizontalPosition: 'end', verticalPosition: 'top' },
        );

        this.router.navigateByUrl('/app/users');
      },
      error: () => {
        this.saving = false;
        this.snackbar.open('Something went wrong. Trt again.', 'Close', { duration: 3000 });
      },
    });
  }

  cancel() {
    this.router.navigateByUrl('/app/users');
  }

  //helpers
  showError(controlName: 'name' | 'email' | 'role') {
    const c = this.form.get(controlName);
    return !!c && c.invalid && (c.touched || this.submitted);
  }
}
