import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-enrollment-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <div class="card-title">
        <span>📝 Registro de Matrícula (US-01)</span>
      </div>

      <!-- Success / Error banners -->
      <div *ngIf="successMessage" class="alert alert-success">
        ✅ {{ successMessage }}
      </div>
      <div *ngIf="errorMessage" class="alert alert-danger">
        ⚠️ {{ errorMessage }}
      </div>

      <form (ngSubmit)="onSubmit()" #enrollForm="ngForm">
        <!-- Student Section -->
        <h3 class="section-heading">Datos del Alumno / Estudiante</h3>
        <div class="form-grid mb-3">
          <div class="form-group">
            <label class="form-label">DNI del Alumno</label>
            <input 
              type="text" 
              class="form-control" 
              name="studentDni"
              [(ngModel)]="enrollment.studentDni" 
              maxLength="8"
              placeholder="Ingrese DNI (8 dígitos)"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label">Nombres</label>
            <input 
              type="text" 
              class="form-control" 
              name="studentFirstName"
              [(ngModel)]="enrollment.studentFirstName" 
              placeholder="Nombres completos"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label">Apellidos</label>
            <input 
              type="text" 
              class="form-control" 
              name="studentLastName"
              [(ngModel)]="enrollment.studentLastName" 
              placeholder="Apellidos completos"
              required
            />
          </div>
        </div>

        <div class="form-grid mb-3">
          <div class="form-group">
            <label class="form-label">Correo Personal</label>
            <input 
              type="email" 
              class="form-control" 
              name="studentPersonalEmail"
              [(ngModel)]="enrollment.studentPersonalEmail" 
              placeholder="ejemplo&#64;gmail.com"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label">Teléfono / Celular</label>
            <input 
              type="text" 
              class="form-control" 
              name="studentPhone"
              [(ngModel)]="enrollment.studentPhone" 
              placeholder="987654321"
              required
            />
          </div>
        </div>

        <!-- Enrollment Details Section -->
        <h3 class="section-heading">Detalles de Matrícula</h3>
        <div class="form-grid mb-3">
          <div class="form-group">
            <label class="form-label">Carrera Profesional</label>
            <select 
              class="form-control" 
              name="careerId"
              [(ngModel)]="enrollment.careerId"
              (change)="onCareerChange()"
              required
            >
              <option value="">Seleccione una carrera...</option>
              <option *ngFor="let c of careers" [value]="c.careerId">
                {{ c.careerName }}
              </option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Sede / Campus</label>
            <select 
              class="form-control" 
              name="campusId"
              [(ngModel)]="enrollment.campusId"
              required
            >
              <option value="">Seleccione una sede...</option>
              <option *ngFor="let s of campuses" [value]="s.campusId">
                {{ s.campusName }} ({{ s.city }})
              </option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Asesor Comercial / Promotor</label>
            <select 
              class="form-control" 
              name="promoterDni"
              [(ngModel)]="enrollment.promoterDni"
              required
            >
              <option value="">Seleccione un promotor...</option>
              <option *ngFor="let p of promoters" [value]="p.dni">
                {{ p.fullName }}
              </option>
            </select>
          </div>
        </div>

        <div class="form-grid mb-3">
          <div class="form-group">
            <label class="form-label">Periodo Académico</label>
            <input 
              type="text" 
              class="form-control" 
              name="period"
              [(ngModel)]="enrollment.period" 
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label">Monto de Matrícula (S/.)</label>
            <input 
              type="number" 
              class="form-control" 
              name="amount"
              [(ngModel)]="enrollment.amount" 
              step="0.01"
              required
            />
          </div>
          <div class="form-group flex-end">
            <label class="form-label">&nbsp;</label>
            <button 
              type="submit" 
              class="btn btn-primary"
              style="width: 100%; height: 43px;"
              [disabled]="loading || !enrollForm.form.valid"
            >
              🚀 Registrar Matrícula
            </button>
          </div>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .section-heading {
      font-size: 0.95rem;
      font-weight: 700;
      color: #1e293b;
      border-bottom: 2px solid #f1f5f9;
      padding-bottom: 0.5rem;
      margin-bottom: 1.25rem;
      margin-top: 1.5rem;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }

    .form-group.flex-end {
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
    }
  `]
})
export class EnrollmentRegisterComponent implements OnInit {
  campuses: any[] = [];
  careers: any[] = [];
  promoters: any[] = [];

  enrollment = {
    studentDni: '',
    studentFirstName: '',
    studentLastName: '',
    studentPersonalEmail: '',
    studentPhone: '',
    careerId: '',
    campusId: '',
    promoterDni: '',
    period: '2026-I',
    amount: 0
  };

  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    if (!localStorage.getItem('user')) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadCatalogs();
  }

  loadCatalogs() {
    this.http.get<any[]>('http://localhost:8080/api/campuses').subscribe(data => this.campuses = data);
    this.http.get<any[]>('http://localhost:8080/api/careers').subscribe(data => this.careers = data);
    this.http.get<any[]>('http://localhost:8080/api/promoters').subscribe(data => this.promoters = data);
  }

  onCareerChange() {
    const selected = this.careers.find(c => c.careerId === this.enrollment.careerId);
    if (selected) {
      // Set typical installment or part of investment (e.g. 1/3 of the general career investment or custom logic)
      // Standard initial enrollment amount is usually around S/. 3000 to S/. 5000 based on initial inserts
      this.enrollment.amount = selected.investment / selected.durationCycles;
    }
  }

  onSubmit() {
    this.successMessage = '';
    this.errorMessage = '';
    this.loading = true;

    this.http.post('http://localhost:8080/api/enrollments', this.enrollment).subscribe({
      next: (res: any) => {
        this.successMessage = `Matrícula ${res.enrollmentId} registrada exitosamente para el estudiante ${res.student.firstName} ${res.student.lastName}.`;
        this.loading = false;
        // Reset form
        this.enrollment = {
          studentDni: '',
          studentFirstName: '',
          studentLastName: '',
          studentPersonalEmail: '',
          studentPhone: '',
          careerId: '',
          campusId: '',
          promoterDni: '',
          period: '2026-I',
          amount: 0
        };
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = err.error?.message || 'Error al procesar el registro de matrícula.';
        this.loading = false;
      }
    });
  }
}
