import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, RouteReuseStrategy } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { Capacitor } from '@capacitor/core';
import OneSignal from 'onesignal-cordova-plugin';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes),
    provideHttpClient(),
    Storage,
  ],
}).then(() => {
  if (Capacitor.isNativePlatform()) {
    OneSignal.initialize('ytfpmmzpyuew43xat2y5leeig');
    OneSignal.Notifications.requestPermission();
  }
});