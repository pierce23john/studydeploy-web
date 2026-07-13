# StudyDeployWeb

Angular frontend for the ACA vs AKS learning workspace.

It loads forecast data from the ASP.NET Core API at `/weatherforecast`.

## Layout

- `deploy/aca/web.containerapp.yaml`: Azure Container Apps manifest
- `deploy/aks/`: Kubernetes manifests for AKS

## Local run

The app resolves runtime config from `src/assets/config.json`.

At app startup, `APP_INITIALIZER` loads `/assets/config.json` before Angular bootstraps. The API base URL comes from `config.apiUrl` (with Angular environment fallback if missing).

For local development, `src/assets/config.json` defaults to:

```json
{
	"apiUrl": "http://localhost:5070",
	"appName": "StudyDeployWeb"
}
```

```bash
npm install
npm start
```

## Container build

```bash
docker build -t ghcr.io/<owner>/studydeploy-web:latest .
```

For Azure Container Apps, set `API_BASE_URL` in the container app environment variables. The container startup script writes that value to `assets/env.js`, so the Angular app can read it at runtime.

Runtime config generation in container startup uses:

- Template: `src/assets/config.template.json`
- Entrypoint: `entrypoint.sh`

The container sets defaults and generates `/usr/share/nginx/html/assets/config.json` using `envsubst` from `API_URL` (or `API_BASE_URL` for compatibility) and `APP_NAME`.

## GitHub repository prep

This directory is structured to become its own repository.

- initialize Git: `git init`
- add a GitHub remote that matches the intended image name, ideally `studydeploy-web`
- the GitHub Actions workflow at `.github/workflows/container.yml` builds the Angular app and publishes a GHCR image on pushes to `main`, tags starting with `v`, and manual runs

If the repository name is not `studydeploy-web`, update the image references in the deployment manifests or adjust the workflow image name.

## Generated Angular CLI notes

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.27.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
