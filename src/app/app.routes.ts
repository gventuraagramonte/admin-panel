import { Routes } from '@angular/router';
import { Login } from './features/auth/pages/login/login';
import { PrivateLayout } from './layout/private-layout/private-layout';
import { Dashboard } from './features/dashboard/pages/dashboard/dashboard';
import { UsersList } from './features/users/pages/users-list/users-list';
import { RolesAccess } from './features/roles/pages/roles-access/roles-access';
import { UserForm } from './features/users/pages/user-form/user-form';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },

  // Public
  { path: 'login', component: Login },

  // Private (Layout wrapper)
  {
    path: 'app',
    component: PrivateLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: Dashboard },

      { path: 'users', component: UsersList },
      { path: 'users/new', component: UserForm },
      { path: 'users/:id/edit', component: UserForm },

      { path: 'roles', component: RolesAccess },
    ],
  },

  { path: '**', redirectTo: 'login' },
];
