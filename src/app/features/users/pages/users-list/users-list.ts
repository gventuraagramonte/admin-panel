import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { User } from '../../models/user.model';

type UserRole = 'admin' | 'manager' | 'user';
type UserStatus = 'active' | 'inactive';

interface UserRow {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

@Component({
  selector: 'app-users-list',
  imports: [
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList {
  constructor(
    private router: Router,
    private usersService: UsersService,
  ) {}

  displayedColumns: (keyof UserRow | 'actions')[] = ['name', 'email', 'role', 'status', 'actions'];

  data: UserRow[] = [];
  filtered: UserRow[] = [];

  ngOnInit() {
    this.usersService.getAll().subscribe((users) => {
      this.data = users.map((u) => this.toRow(u));
      this.filtered = [...this.data];
    });
  }

  private toRow(u: User): UserRow {
    return {
      id: u.id ?? '',
      name: u.name,
      email: u.email,
      role: u.role,
      status: u.active ? 'active' : 'inactive',
    };
  }

  onSearch(value: string) {
    const q = value.trim().toLowerCase();
    if (!q) {
      this.filtered = [...this.data];
      return;
    }

    this.filtered = this.data.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLocaleLowerCase().includes(q) ||
        u.status.toLocaleLowerCase().includes(q),
    );
  }

  goNew() {
    this.router.navigateByUrl('/app/users/new');
  }

  goEdit(id: string) {
    this.router.navigateByUrl(`/app/users/${id}/edit`);
  }
}
