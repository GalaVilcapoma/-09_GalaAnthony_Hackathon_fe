import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-commissions-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-header mb-3">
      <h2>📊 Dashboard de Comisiones (US-04)</h2>
      <p class="subtitle-desc">Métricas y comisiones estimadas (10%) para promotores y asesores comerciales activos.</p>
    </div>

    <!-- Summary Statistics Grid -->
    <div class="stats-grid mb-3">
      <div class="stat-card border-blue">
        <div class="stat-icon-wrapper bg-light-blue">
          <span class="stat-icon">💰</span>
        </div>
        <div class="stat-info">
          <span class="stat-label">Ventas Recaudadas</span>
          <span class="stat-value">S/. {{ totalSales | number:'1.2-2' }}</span>
        </div>
      </div>

      <div class="stat-card border-green">
        <div class="stat-icon-wrapper bg-light-green">
          <span class="stat-icon">📈</span>
        </div>
        <div class="stat-info">
          <span class="stat-label">Comisiones Estimadas</span>
          <span class="stat-value">S/. {{ totalCommissions | number:'1.2-2' }}</span>
        </div>
      </div>

      <div class="stat-card border-orange">
        <div class="stat-icon-wrapper bg-light-orange">
          <span class="stat-icon">🎓</span>
        </div>
        <div class="stat-info">
          <span class="stat-label">Matrículas Activas</span>
          <span class="stat-value">{{ totalActiveEnrollments }}</span>
        </div>
      </div>
    </div>

    <!-- Detailed Advisors Table -->
    <div class="card">
      <div class="card-title">
        <span>💼 Reporte Detallado por Promotor</span>
      </div>

      <div class="table-container" *ngIf="commissions.length > 0; else noData">
        <table class="table">
          <thead>
            <tr>
              <th>Promotor / Asesor</th>
              <th>Sede Base</th>
              <th class="text-center">Matrículas Activas</th>
              <th class="text-right">Monto Recaudado (S/.)</th>
              <th class="text-right">Comisión Estimada (10%)</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let c of commissions">
              <td>
                <div class="promoter-cell">
                  <span class="pr-name">{{ c.promoterName }}</span>
                  <span class="pr-dni">DNI: {{ c.promoterDni }}</span>
                </div>
              </td>
              <td>{{ c.campusName }}</td>
              <td class="text-center">
                <span class="badge badge-enrollments">{{ c.totalActiveEnrollments }}</span>
              </td>
              <td class="text-right font-medium">S/. {{ c.totalSalesAmount | number:'1.2-2' }}</td>
              <td class="text-right font-bold text-green">S/. {{ c.estimatedCommissions | number:'1.2-2' }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ng-template #noData>
        <div class="no-records">
          📭 No hay datos disponibles para mostrar en el dashboard.
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .subtitle-desc {
      font-size: 0.9rem;
      color: #64748b;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.5rem;
    }

    .stat-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 1.25rem;
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05);
    }

    .border-blue { border-left: 5px solid #3b82f6; }
    .border-green { border-left: 5px solid #22c55e; }
    .border-orange { border-left: 5px solid #f97316; }

    .stat-icon-wrapper {
      width: 48px;
      height: 48px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
    }

    .bg-light-blue { background-color: #eff6ff; }
    .bg-light-green { background-color: #f0fdf4; }
    .bg-light-orange { background-color: #fff7ed; }

    .stat-info {
      display: flex;
      flex-direction: column;
    }

    .stat-label {
      font-size: 0.8rem;
      font-weight: 600;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .stat-value {
      font-size: 1.4rem;
      font-weight: 700;
      color: #0f172a;
      margin-top: 0.25rem;
    }

    .promoter-cell {
      display: flex;
      flex-direction: column;
    }

    .pr-name {
      font-weight: 600;
      color: #0f172a;
    }

    .pr-dni {
      font-size: 0.775rem;
      color: #64748b;
    }

    .badge-enrollments {
      background-color: #eff6ff;
      color: #1d4ed8;
      padding: 0.35rem 0.75rem;
      font-size: 0.85rem;
      font-weight: 700;
    }

    .font-medium {
      font-weight: 500;
    }

    .font-bold {
      font-weight: 700;
    }

    .text-green {
      color: #16a34a;
    }

    .text-center {
      text-align: center;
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
export class CommissionsDashboardComponent implements OnInit {
  commissions: any[] = [];
  totalSales = 0;
  totalCommissions = 0;
  totalActiveEnrollments = 0;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    if (!localStorage.getItem('user')) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadCommissions();
  }

  loadCommissions() {
    this.http.get<any[]>('http://localhost:8080/api/dashboard/commissions').subscribe({
      next: (data) => {
        this.commissions = data;
        this.calculateTotals();
      },
      error: (err) => console.error('Error fetching dashboard commissions:', err)
    });
  }

  calculateTotals() {
    this.totalSales = this.commissions.reduce((acc, c) => acc + c.totalSalesAmount, 0);
    this.totalCommissions = this.commissions.reduce((acc, c) => acc + c.estimatedCommissions, 0);
    this.totalActiveEnrollments = this.commissions.reduce((acc, c) => acc + c.totalActiveEnrollments, 0);
  }
}
