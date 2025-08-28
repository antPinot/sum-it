import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './interceptors/auth.interceptor';

const routes: Routes = [
  {
    path: 'home',
    title : 'Accueil',
    data:{icon : 'home-outline'},
    loadChildren: () =>
      import('./home/home.module').then((m) => m.HomePageModule),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'summitlist',
    title: 'Liste des sommets',
    data:{icon : 'triangle-outline'},
    loadChildren: () =>
      import('./summits/summits.module').then((m) => m.SummitsPageModule),
  },
  {
    path: 'auth',
    data:{icon : 'person-outline'},
    loadChildren: () =>
      import('./auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'profile',
    title: 'Mon Compte',
    data:{icon : 'person-outline'},
    loadChildren: () =>
      import('./profile/profile.module').then((m) => m.ProfileModule),
    canActivate: [AuthGuard],
  },
  {
    path: 'favorites',
    title: 'Favoris',
    data:{icon : 'heart-outline'},
    loadChildren: () =>
      import('./summits/summits.module').then((m) => m.SummitsPageModule),
    canActivate: [AuthGuard],
  }
];

@NgModule({
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
  ],
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
