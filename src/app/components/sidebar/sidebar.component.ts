import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

// Lucide icon helper
declare var lucide: any;

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar">
      <!-- Logo Header -->
      <div class="sidebar-header">
        <div class="logo-box">
          <i data-lucide="graduation-cap" class="logo-icon"></i>
        </div>
        <div class="logo-text">
          <span class="logo-title">MATRÍCULA</span>
          <span class="logo-subtitle">CLOUD 360</span>
        </div>
      </div>

      <!-- Academic Period Badge -->
      <div class="period-badge-container">
        <div class="period-badge">
          EduFuturo · 2026-I
        </div>
      </div>

      <!-- Navigation List -->
      <nav class="sidebar-nav">
        <span class="section-title">MÓDULOS</span>
        <ul class="nav-list">
          <li class="nav-item">
            <a routerLink="/enrollments/register" routerLinkActive="active" class="nav-link">
              <i data-lucide="plus-circle" class="nav-icon"></i>
              <div class="link-text">
                <span class="link-title">Registro de Matrícula</span>
                <span class="link-subtitle">US-01</span>
              </div>
            </a>
          </li>
          <li class="nav-item">
            <a routerLink="/enrollments" routerLinkActive="active" class="nav-link">
              <i data-lucide="folder" class="nav-icon"></i>
              <div class="link-text">
                <span class="link-title">Gestión de Registros</span>
                <span class="link-subtitle">US-02</span>
              </div>
            </a>
          </li>
          <li class="nav-item">
            <a routerLink="/academic-load" routerLinkActive="active" class="nav-link">
              <i data-lucide="book-open" class="nav-icon"></i>
              <div class="link-text">
                <span class="link-title">Carga Horaria</span>
                <span class="link-subtitle">US-03</span>
              </div>
            </a>
          </li>
          <li class="nav-item">
            <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">
              <i data-lucide="bar-chart-2" class="nav-icon"></i>
              <div class="link-text">
                <span class="link-title">Dashboard Comisiones</span>
                <span class="link-subtitle">US-04</span>
              </div>
            </a>
          </li>
        </ul>
      </nav>

      <!-- Sidebar Footer User Info -->
      <div class="sidebar-footer">
        <div class="user-card">
          <div class="avatar">AG</div>
          <div class="user-info">
            <div class="user-name">Administrador General</div>
            <div class="user-scope">Nacional</div>
          </div>
        </div>
        <div class="footer-actions">
          <span class="role-badge">Supervisor</span>
          <button (click)="logout()" class="logout-btn">
            <i data-lucide="log-out" class="logout-icon"></i> Salir
          </button>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 270px;
      height: 100vh;
      background-color: var(--sidebar-bg);
      color: #ffffff;
      display: flex;
      flex-direction: column;
      border-right: 1px solid rgba(255, 255, 255, 0.05);
      flex-shrink: 0;
    }

    .sidebar-header {
      padding: 1.75rem 1.5rem 1rem 1.5rem;
      display: flex;
      align-items: center;
      gap: 0.85rem;
    }

    .logo-box {
      background-color: #2563eb;
      width: 44px;
      height: 44px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 10px rgba(37, 99, 235, 0.3);
    }

    .logo-icon {
      color: #ffffff;
      width: 24px;
      height: 24px;
    }

    .logo-text {
      display: flex;
      flex-direction: column;
    }

    .logo-title {
      font-size: 1.1rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: #ffffff;
    }

    .logo-subtitle {
      font-size: 0.85rem;
      font-weight: 600;
      color: #3b82f6;
      letter-spacing: 0.05em;
    }

    .period-badge-container {
      padding: 0 1.5rem 1.25rem 1.5rem;
    }

    .period-badge {
      display: inline-block;
      background-color: rgba(255, 255, 255, 0.07);
      color: rgba(255, 255, 255, 0.6);
      padding: 0.35rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 550;
    }

    .sidebar-nav {
      flex: 1;
      padding: 1rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .section-title {
      font-size: 0.725rem;
      font-weight: 700;
      color: rgba(255, 255, 255, 0.4);
      letter-spacing: 0.1em;
      margin-left: 0.75rem;
      margin-bottom: 0.5rem;
      text-transform: uppercase;
    }

    .nav-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 0.9rem;
      padding: 0.85rem 1rem;
      border-radius: 10px;
      color: rgba(255, 255, 255, 0.65);
      text-decoration: none;
      transition: all 0.2s ease;
    }

    .nav-link:hover {
      background-color: var(--sidebar-hover);
      color: #ffffff;
    }

    .nav-link.active {
      background-color: var(--sidebar-active);
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
    }

    .nav-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
    }

    .link-text {
      display: flex;
      flex-direction: column;
    }

    .link-title {
      font-size: 0.875rem;
      font-weight: 600;
    }

    .link-subtitle {
      font-size: 0.725rem;
      color: rgba(255, 255, 255, 0.45);
      margin-top: 0.1rem;
    }

    .nav-link.active .link-subtitle {
      color: rgba(255, 255, 255, 0.8);
    }

    .sidebar-footer {
      padding: 1.5rem;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      background-color: rgba(0, 0, 0, 0.15);
    }

    .user-card {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .avatar {
      width: 36px;
      height: 36px;
      background-color: #2563eb;
      color: #ffffff;
      font-weight: 700;
      font-size: 0.85rem;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 6px rgba(37, 99, 235, 0.2);
    }

    .user-info {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      font-size: 0.825rem;
      font-weight: 600;
      color: #ffffff;
    }

    .user-scope {
      font-size: 0.725rem;
      color: rgba(255, 255, 255, 0.45);
    }

    .footer-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .role-badge {
      background-color: #fef3c7;
      color: #d97706;
      padding: 0.25rem 0.6rem;
      border-radius: 6px;
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .logout-btn {
      background: none;
      border: none;
      color: rgba(255, 255, 255, 0.45);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.35rem;
      transition: color 0.2s;
    }

    .logout-btn:hover {
      color: #ef4444;
    }

    .logout-icon {
      width: 14px;
      height: 14px;
    }
  `
  ]
})
export class SidebarComponent implements AfterViewInit {
  constructor(private router: Router) {}

  ngAfterViewInit() {
    // Re-trigger lucide icons
    setTimeout(() => {
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    }, 100);
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
