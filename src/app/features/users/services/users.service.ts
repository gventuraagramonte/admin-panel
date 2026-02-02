import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private data: User[] = [
    { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'admin', active: true },
    { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'manager', active: true },
    { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'user', active: false },
    { id: '4', name: 'Olivia Romero', email: 'olivia@example.com', role: 'user', active: true },
  ];

  getAll() {
    return of<User[]>([...this.data]);
  }

  getById(id: string) {
    const found = this.data.find((u) => u.id === id);
    return of<User>(
      found ?? {
        id,
        name: 'Alice Smith',
        email: 'alice@example.com',
        role: 'admin',
        active: true,
      },
    );
  }

  create(user: User) {
    console.log('CREATE', user);
    this.data = [{ ...user, id: crypto.randomUUID() }, ...this.data];
    return of(true);
  }

  update(id: string, user: User) {
    console.log('UPDATE', id, user);
    this.data = this.data.map((u) => (u.id === id ? { ...u, ...user, id } : u));
    return of(true);
  }
}
