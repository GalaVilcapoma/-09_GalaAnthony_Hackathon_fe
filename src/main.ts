import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { LoginComponent } from './app/components/login/login.component';
import { CommissionsDashboardComponent } from './app/components/commissions-dashboard/commissions-dashboard.component';
import { EnrollmentRegisterComponent } from './app/components/enrollment-register/enrollment-register.component';
import { EnrollmentListComponent } from './app/components/enrollment-list/enrollment-list.component';
import { AcademicLoadComponent } from './app/components/academic-load/academic-load.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: CommissionsDashboardComponent },
  { path: 'enrollments/register', component: EnrollmentRegisterComponent },
  { path: 'enrollments', component: EnrollmentListComponent },
  { path: 'academic-load', component: AcademicLoadComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient()
  ]
}).catch(err => console.error(err));
