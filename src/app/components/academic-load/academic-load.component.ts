import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-academic-load',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="split-layout">
      <!-- Left side: Form to Assign Teacher -->
      <div class="card form-column">
        <div class="card-title">
          <span>📚 Asignación de Carga Docente (US-03)</span>
        </div>

        <div *ngIf="successMessage" class="alert alert-success">
          ✅ {{ successMessage }}
        </div>
        <div *ngIf="errorMessage" class="alert alert-danger">
          ⚠️ {{ errorMessage }}
        </div>

        <form (ngSubmit)="onSubmit()" #loadForm="ngForm">
          <div class="form-group">
            <label class="form-label">Carrera</label>
            <select 
              class="form-control" 
              name="careerId"
              [(ngModel)]="assignment.careerId"
              required
            >
              <option value="">Seleccione una carrera...</option>
              <option *ngFor="let c of careers" [value]="c.careerId">
                {{ c.careerName }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Curso / Asignatura</label>
            <select 
              class="form-control" 
              name="courseId"
              [(ngModel)]="assignment.courseId"
              required
            >
              <option value="">Seleccione un curso...</option>
              <option *ngFor="let crs of courses" [value]="crs.courseId">
                {{ crs.courseName }} (Créditos: {{ crs.credits }})
              </option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Docente / Profesor</label>
            <select 
              class="form-control" 
              name="teacherId"
              [(ngModel)]="assignment.teacherId"
              required
            >
              <option value="">Seleccione un docente...</option>
              <option *ngFor="let t of teachers" [value]="t.teacherId">
                {{ t.fullName }} - Esp. {{ t.specialty }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Periodo Académico</label>
            <input 
              type="text" 
              class="form-control" 
              name="period"
              [(ngModel)]="assignment.period" 
              placeholder="2026-I"
              required
            />
          </div>

          <button 
            type="submit" 
            class="btn btn-primary"
            style="width: 100%; margin-top: 1rem;"
            [disabled]="loading || !loadForm.form.valid"
          >
            💾 Asignar / Actualizar Docente
          </button>
        </form>
      </div>

      <!-- Right side: Current Carga Horaria Table -->
      <div class="card list-column">
        <div class="card-title flex-between">
          <span>📅 Carga Horaria Vigente</span>
          <div class="period-filter">
            <label class="form-label select-lbl">Periodo:</label>
            <input 
              type="text" 
              class="form-control filter-input" 
              [(ngModel)]="filterPeriod"
              (ngModelChange)="loadAcademicLoad()"
            />
          </div>
        </div>

        <div class="table-container" *ngIf="loads.length > 0; else noData">
          <table class="table">
            <thead>
              <tr>
                <th>Carrera</th>
                <th>Curso</th>
                <th>Docente Asignado</th>
                <th>Contacto</th>
                <th>Ciclo</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let l of loads">
                <td><strong>{{ l.career.careerName }}</strong></td>
                <td>
                  <div class="course-cell">
                    <span class="crs-name">{{ l.course.courseName }}</span>
                    <span class="crs-credits">Créditos: {{ l.course.credits }}</span>
                  </div>
                </td>
                <td>
                  <div class="teacher-cell">
                    <span class="tch-name">{{ l.teacher.fullName }}</span>
                    <span class="tch-spec">Esp. {{ l.teacher.specialty }}</span>
                  </div>
                </td>
                <td class="email-text">{{ l.teacher.corporateEmail }}</td>
                <td><span class="badge badge-active">{{ l.id.period }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <ng-template #noData>
          <div class="no-records">
            📭 No hay carga académica registrada para el período {{ filterPeriod }}.
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .split-layout {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
      align-items: flex-start;
    }

    .form-column {
      flex: 1 1 350px;
    }

    .list-column {
      flex: 2 2 600px;
    }

    .course-cell, .teacher-cell {
      display: flex;
      flex-direction: column;
    }

    .crs-name, .tch-name {
      font-weight: 600;
      color: #0f172a;
    }

    .crs-credits, .tch-spec {
      font-size: 0.775rem;
      color: #64748b;
    }

    .email-text {
      font-size: 0.825rem;
      color: #3b82f6;
    }

    .period-filter {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .select-lbl {
      margin-bottom: 0;
    }

    .filter-input {
      width: 100px;
      padding: 0.4rem 0.75rem;
      font-size: 0.85rem;
    }

    .no-records {
      text-align: center;
      padding: 3rem;
      color: #64748b;
      font-size: 1rem;
      background: #f8fafc;
      border-radius: 8px;
      border: 1px dashed #cbd5e1;
    }
  `]
})
export class AcademicLoadComponent implements OnInit {
  careers: any[] = [];
  courses: any[] = [];
  teachers: any[] = [];
  loads: any[] = [];

  assignment = {
    careerId: '',
    courseId: '',
    teacherId: '',
    period: '2026-I'
  };

  filterPeriod = '2026-I';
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
    this.loadAcademicLoad();
  }

  loadCatalogs() {
    this.http.get<any[]>('http://localhost:8080/api/careers').subscribe(data => this.careers = data);
    this.http.get<any[]>('http://localhost:8080/api/courses').subscribe(data => this.courses = data);
    this.http.get<any[]>('http://localhost:8080/api/teachers').subscribe(data => this.teachers = data);
  }

  loadAcademicLoad() {
    this.http.get<any[]>(`http://localhost:8080/api/academic-loads?period=${this.filterPeriod}`).subscribe({
      next: (data) => this.loads = data,
      error: (err) => console.error('Error fetching academic loads:', err)
    });
  }

  onSubmit() {
    this.successMessage = '';
    this.errorMessage = '';
    this.loading = true;

    // Convert teacherId to integer
    const payload = {
      ...this.assignment,
      teacherId: parseInt(this.assignment.teacherId, 10)
    };

    this.http.post('http://localhost:8080/api/academic-loads', payload).subscribe({
      next: (res: any) => {
        this.successMessage = `Carga docente asignada con éxito para el período ${res.id.period}.`;
        this.loading = false;
        this.loadAcademicLoad();
        // Reset selections
        this.assignment.careerId = '';
        this.assignment.courseId = '';
        this.assignment.teacherId = '';
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = err.error?.message || 'Error al guardar la asignación.';
        this.loading = false;
      }
    });
  }
}
