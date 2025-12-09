import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import 'dap-design-system';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
