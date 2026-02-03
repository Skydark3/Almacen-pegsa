import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { FormsModule } from '@angular/forms';
import { importProvidersFrom } from '@angular/core';
bootstrapApplication(App, { providers: [ importProvidersFrom(FormsModule) ] });