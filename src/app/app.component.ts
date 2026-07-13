import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import { AppConfigService } from './app-config.service';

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
  readonly apiBaseUrl: string;
  readonly title = 'StudyDeployWeb';

  loading = false;
  errorMessage = '';
  forecasts: WeatherForecast[] = [];

  constructor(
    private readonly http: HttpClient,
    private readonly appConfigService: AppConfigService
  ) {
    this.apiBaseUrl = this.appConfigService.apiUrl;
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
