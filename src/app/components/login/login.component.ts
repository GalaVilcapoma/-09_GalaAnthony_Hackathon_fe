import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-wrapper">
      <div class="login-card">
        <!-- Title and Subtitle -->
        <h2 class="login-title">Iniciar sesión</h2>
        <p class="login-subtitle">Acceso restringido al personal autorizado de EduFuturo.</p>

        <!-- Error Alert -->
        <div *ngIf="errorMessage" class="login-error">
          {{ errorMessage }}
        </div>

        <form (ngSubmit)="onSubmit()">
          <!-- Email field -->
          <div class="form-group">
            <label class="form-label">Correo Institucional</label>
            <input 
              type="email" 
              name="email"
              [(ngModel)]="email" 
              placeholder="usuario&#64;edufuturo.pe" 
              class="form-control login-input" 
              required
            />
          </div>

          <!-- Password field -->
          <div class="form-group">
            <label class="form-label">Contraseña</label>
            <div class="password-wrapper">
              <input 
                [type]="showPassword ? 'text' : 'password'" 
                name="password"
                [(ngModel)]="password" 
                placeholder="••••••••" 
                class="form-control login-input" 
                required
              />
              <button 
                type="button" 
                (click)="togglePassword()" 
                class="password-toggle-btn"
              >
                <i [className]="showPassword ? 'eye-off-icon' : 'eye-icon'">👁️</i>
              </button>
            </div>
          </div>

          <!-- Submit Button -->
          <button 
            type="submit" 
            class="btn btn-login" 
            [disabled]="loading"
          >
            <span *ngIf="loading" class="spinner"></span>
            🔒 {{ loading ? 'Ingresando...' : 'Ingresar al sistema' }}
          </button>
        </form>

        <!-- Footer link -->
        <p class="login-footer">
          ¿Problemas de acceso? Contacte al administrador de sistemas.
        </p>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      width: 100%;
      background-color: #f5f7fb;
      padding: 1.5rem;
    }

    .login-card {
      width: 100%;
      max-width: 440px;
      background: #ffffff;
      border-radius: 12px;
      padding: 3rem 2.5rem;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 16px -8px rgba(0, 0, 0, 0.05);
      border: 1px solid #e2e8f0;
    }

    .login-title {
      font-size: 1.85rem;
      font-weight: 700;
      color: #0f172a;
      letter-spacing: -0.02em;
      margin-bottom: 0.5rem;
      font-family: 'Outfit', sans-serif;
    }

    .login-subtitle {
      font-size: 0.9rem;
      color: #64748b;
      margin-bottom: 2.25rem;
    }

    .login-input {
      padding: 0.85rem 1rem !important;
      font-size: 0.925rem;
      border-color: #cbd5e1;
      border-radius: 8px;
    }

    .login-input:focus {
      border-color: #3b82f6;
    }

    .password-wrapper {
      position: relative;
    }

    .password-toggle-btn {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      cursor: pointer;
      color: #64748b;
      font-size: 1.1rem;
    }

    .btn-login {
      width: 100%;
      padding: 0.85rem;
      background-color: #8fa9f3;
      color: #ffffff;
      font-weight: 600;
      font-size: 0.95rem;
      border-radius: 8px;
      margin-top: 1.5rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 4px 10px rgba(143, 169, 243, 0.25);
    }

    .btn-login:hover {
      background-color: #7b96e1;
    }

    .login-error {
      background-color: #fef2f2;
      border: 1px solid #fee2e2;
      color: #b91c1c;
      padding: 0.75rem 1rem;
      border-radius: 6px;
      font-size: 0.85rem;
      margin-bottom: 1.5rem;
    }

    .login-footer {
      text-align: center;
      font-size: 0.8rem;
      color: #64748b;
      margin-top: 1rem;
    }

    .spinner {
      display: inline-block;
      width: 1rem;
      height: 1rem;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      border-top-color: white;
      animation: spin 1s ease-in-out infinite;
      margin-right: 0.5rem;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  showPassword = false;
  loading = false;
  errorMessage = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    // If user already logged in, send them to dashboard
    if (localStorage.getItem('user')) {
      this.router.navigate(['/dashboard']);
    }
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    this.errorMessage = '';
    this.loading = true;

    this.http.post<any>('http://localhost:8080/api/auth/login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (user) => {
        localStorage.setItem('user', JSON.stringify(user));
        this.router.navigate(['/dashboard']);
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = err.error?.message || 'Error de conexión con el servidor.';
        this.loading = false;
      }
    });
  }
}
