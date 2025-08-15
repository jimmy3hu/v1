import { bootstrapApplication } from '@angular/platform-browser';
import { provideClientHydration } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

bootstrapApplication(AppComponent, {
  ...config,
  providers: [
    ...(config.providers || []),
    provideClientHydration()
  ]
})
.catch(err => console.error(err));

