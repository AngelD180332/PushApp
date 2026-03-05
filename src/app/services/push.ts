import { Injectable } from '@angular/core';
import OneSignal from 'onesignal-cordova-plugin';





@Injectable({
  providedIn: 'root',
})
export class Push {
  constructor(private oneSignal:OneSignal) {}

  configuracionInicial(){
    this.oneSignal.startInit('ytfpmmzpyuew43xat2y5leeig');
    this.oneSignal.inFocusDisplaying(this.oneSignal.OSInFocusDisplayOption.Notification);

    this.oneSignal.handleNotificationReceived().subscribe(() => {
      // do something when notification is received
    });
    this.oneSignal.handleNotificationOpened().subscribe(() => {
      // do something when a notification is opened
    });
    this.oneSignal.endInit();
  }
  
}
