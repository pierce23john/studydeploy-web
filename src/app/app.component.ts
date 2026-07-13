import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';

interface WeatherForecast {
  date: string;
  temperatureC: number;
  summary: string;
  temperatureF: number;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, DatePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly apiBaseUrl = (window as typeof window & { __env?: { API_BASE_URL?: string } }).__env?.API_BASE_URL ?? 'http://localhost:5070';
  readonly title = 'StudyDeployWeb';

  loading = false;
  errorMessage = '';
  forecasts: WeatherForecast[] = [];

  constructor(private readonly http: HttpClient) {
    this.loadForecasts();
  }

  loadForecasts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.http.get<WeatherForecast[]>(`${this.apiBaseUrl}/weatherforecast`)
      .pipe(finalize(() => {
        this.loading = false;
      }))
      .subscribe({
        next: forecasts => {
          this.forecasts = forecasts;
        },
        error: () => {
          this.errorMessage = `Could not reach ${this.apiBaseUrl}/weatherforecast`;
          this.forecasts = [];
        }
      });
  }
}
