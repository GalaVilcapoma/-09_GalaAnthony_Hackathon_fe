import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-enrollment-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <div class="card-title">
        <span>🗑️ Gestión de Registros / Matrículas Activas (US-02)</span>
      </div>

      <!-- Messages -->
      <div *ngIf="successMessage" class="alert alert-success">
        ✅ {{ successMessage }}
      </div>
      <div *ngIf="errorMessage" class="alert alert-danger">
        ⚠️ {{ errorMessage }}
      </div>

      <p class="subtitle-desc">
        Lista de alumnos inscritos en el sistema. Las matrículas que sean anuladas serán dadas de baja en el dashboard comisiones y liberarán la restricción única del alumno.
      </p>

      <div class="table-container" *ngIf="enrollments.length > 0; else noData">
        <table class="table">
          <thead>
            <tr>
              <th>Cód. Matrícula</th>
              <th>Estudiante (DNI)</th>
              <th>Carrera</th>
              <th>Sede</th>
              <th>Asesor</th>
              <th>Monto (S/.)</th>
              <th>Periodo</th>
              <th>Fecha Registro</th>
              <th class="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let e of enrollments">
              <td><strong>{{ e.enrollmentId }}</strong></td>
              <td>
                <div class="student-cell">
                  <span class="student-name">{{ e.student.firstName }} {{ e.student.lastName }}</span>
                  <span class="student-dni">{{ e.student.dni }}</span>
                </div>
              </td>
              <td>{{ e.career.careerName }}</td>
              <td>{{ e.campus.campusName }}</td>
              <td>{{ e.promoter.fullName }}</td>
              <td>{{ e.amount | number:'1.2-2' }}</td>
              <td><span class="badge badge-active">{{ e.period }}</span></td>
              <td>{{ e.registrationDate | date:'dd/MM/yyyy HH:mm' }}</td>
              <td class="text-right">
                <button 
                  (click)="cancelEnrollment(e.enrollmentId)" 
                  class="btn btn-danger btn-sm"
                >
                  Anular
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ng-template #noData>
        <div class="no-records">
          📭 No hay matrículas activas registradas en el sistema.
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .subtitle-desc {
      font-size: 0.9rem;
      color: #64748b;
      margin-bottom: 1.5rem;
    }

    .student-cell {
      display: flex;
      flex-direction: column;
    }

    .student-name {
      font-weight: 600;
      color: #0f172a;
    }

    .student-dni {
      font-size: 0.775rem;
      color: #64748b;
    }

    .btn-sm {
      padding: 0.4rem 0.85rem;
      font-size: 0.825rem;
      border-radius: 6px;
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
export class EnrollmentListComponent implements OnInit {
  enrollments: any[] = [];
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
    this.loadEnrollments();
  }

  loadEnrollments() {
    this.http.get<any[]>('http://localhost:8080/api/enrollments').subscribe({
      next: (data) => this.enrollments = data,
      error: (err) => console.error('Error fetching enrollments:', err)
    });
  }

  cancelEnrollment(id: string) {
    if (confirm(`¿Está seguro de que desea anular la matrícula ${id}?`)) {
      this.successMessage = '';
      this.errorMessage = '';

      this.http.put(`http://localhost:8080/api/enrollments/${id}/cancel`, {}).subscribe({
        next: (res: any) => {
          this.successMessage = `La matrícula ${id} fue anulada exitosamente del sistema.`;
          this.loadEnrollments();
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = err.error?.message || 'Error al anular la matrícula.';
        }
      });
    }
  }
}
