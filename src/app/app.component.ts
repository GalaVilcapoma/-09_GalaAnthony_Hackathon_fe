import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent],
  template: `
    <div class="app-container">
      <app-sidebar *ngIf="showSidebar()"></app-sidebar>
      <main class="main-content" [style.padding]="showSidebar() ? '2.5rem' : '0'">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class AppComponent {
  constructor(private router: Router) {}

  showSidebar(): boolean {
    return this.router.url !== '/login' && this.router.url !== '/';
  }
}
