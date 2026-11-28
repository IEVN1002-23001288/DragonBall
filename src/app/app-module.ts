import {
  NgModule,
  provideBrowserGlobalErrorListeners,
  isDevMode
} from '@angular/core';

import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { provideServiceWorker } from '@angular/service-worker';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { Heroeslist } from './heroes/heroeslist/heroeslist';
import { HeroesFilterPipe } from './heroes/heroes-filter-pipe';

@NgModule({
  declarations: [
    App,
    Heroeslist,
    HeroesFilterPipe
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],

  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),

    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerImmediately'
    })
  ],

  bootstrap: [App]
})

export class AppModule {}