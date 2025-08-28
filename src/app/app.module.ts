import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy, TitleStrategy } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { WikipediaInterceptor } from './interceptors/wikipedia.interceptor';
import { IonicStorageModule } from '@ionic/storage-angular';
import { SumItTitleStrategy } from './title.strategy';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    HttpClientModule,
    IonicStorageModule.forRoot(),
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: WikipediaInterceptor, multi: true },
    { provide: TitleStrategy, useClass: SumItTitleStrategy}
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
