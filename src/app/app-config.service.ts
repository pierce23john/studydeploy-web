import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';

export interface RuntimeAppConfig {
  apiUrl?: string;
  appName?: string;
}

@Injectable({ providedIn: 'root' })
export class AppConfigService {
  private _config: RuntimeAppConfig = {};

  get config(): RuntimeAppConfig {
    return this._config;
  }

  get apiUrl(): string {
    return this._config.apiUrl ?? environment.apiBaseUrl;
  }

  async load(): Promise<void> {
    try {
      const response = await fetch('/assets/config.json', { cache: 'no-store' });
      if (!response.ok) {
        this._config = {};
        return;
      }

      this._config = await response.json() as RuntimeAppConfig;
    } catch {
      this._config = {};
    }
  }
}
