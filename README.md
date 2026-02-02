## Estructura del proyecto

```
src/
  app/
    core/
      http/
        auth.interceptor.ts
        error.interceptor.ts
      guards/
        auth.guard.ts
        role.guard.ts
      services/
        auth.service.ts
        storage.service.ts
      config/
        app.config.ts
      models/
        api-response.model.ts

    shared/
      ui/
        card/
        table/
        modal/
        form-field/
      pipes/
      directives/
      shared.routes.ts

    layout/
      private-layout/
        private-layout.component.ts
        private-layout.component.html
      components/
        sidebar/
        topbar/

    features/
      auth/
        pages/
          login/
            login.page.ts
            login.page.html
        auth.routes.ts

      dashboard/
        pages/
          dashboard/
            dashboard.page.ts
            dashboard.page.html
        dashboard.routes.ts

      users/
        pages/
          users-list/
            users-list.page.ts
            users-list.page.html
          user-form/
            user-form.page.ts
            user-form.page.html
        components/
          user-table/
        users.routes.ts
        users.service.ts
        users.models.ts

      roles/
        pages/
          roles-access/
            roles-access.page.ts
            roles-access.page.html
        roles.routes.ts
        roles.service.ts
        roles.models.ts

    app.routes.ts
    app.component.ts

```
