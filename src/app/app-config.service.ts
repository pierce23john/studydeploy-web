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
    const configPaths = ['/assets/config.json', '/config.json'];

    try {
      for (const path of configPaths) {
        const response = await fetch(path, { cache: 'no-store' });
        if (!response.ok) {
          continue;
        }

        this._config = await response.json() as RuntimeAppConfig;
        return;
      }

      this._config = {};
    } catch {
      this._config = {};
    }
  }
}
