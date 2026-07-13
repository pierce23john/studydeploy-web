import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import { environment } from '../environments/environment';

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
  private readonly runtimeEnv = (window as Window & { __env?: { API_BASE_URL?: string } }).__env;
  readonly apiBaseUrl = this.runtimeEnv?.API_BASE_URL ?? environment.apiBaseUrl;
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
