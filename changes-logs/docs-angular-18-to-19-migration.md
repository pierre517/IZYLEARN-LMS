# Migration Angular 18 → 19 — Guide de référence

---

## 1. Pourquoi cette migration

Angular 19 introduit plusieurs changements importants :
- **`standalone: false`** devient obligatoire pour les composants/directives/pipes déclarés dans un NgModule — `standalone: true` est maintenant la valeur par défaut implicite
- **`ExperimentalPendingTasks`** renommé en `PendingTasks`
- **`APP_INITIALIZER`** remplacé par `provideAppInitializer()` (optionnel mais recommandé)
- **`browserTarget`** renommé en `buildTarget` dans `@angular-devkit/build-angular:dev-server` et `extract-i18n`
- **TypeScript** : version minimale portée à 5.5
- **zone.js** : version minimale portée à `~0.15.0` (changement majeur vs 0.14.x)
- **`jest-preset-angular`** : version 14.5.x requise pour Angular 19 (14.1.x ne supportait pas Angular 19)

---

## 2. Versions cibles

| Package | Avant | Après |
|---|---|---|
| `@angular/*` | ^18.0.0 | ^19.0.0 |
| `@angular/cdk` | ^18.0.0 | ^19.0.0 |
| `@angular-devkit/*` | ^18.0.0 | ^19.0.0 |
| `@angular-eslint/*` | ^18.0.0 | ^19.0.0 |
| `@nx/*` + `nx` | 18.3.2 | 19.8.14 |
| `@ngrx/*` | 18 | 19 |
| `@ngrx/operators` | 18 | 19 |
| `@ngrx/eslint-plugin` | ^18.0.0 | ^19.0.0 |
| `@nebular/theme` | 14.0.0 | 15.0.0 |
| `@nebular/eva-icons` | 14.0.0 | 15.0.0 |
| `typescript` | 5.4.5 | 5.5.4 |
| `jest-preset-angular` | 14.1.0 | 14.5.3 |
| `zone.js` | 0.14.10 | ~0.15.0 |

---

## 3. Étapes réalisées

### ST3.1 — Dépendances manuelles dans package.json
- `typescript` → `5.5.4`
- `@nebular/theme` → `15.0.0`
- `@nebular/eva-icons` → `15.0.0`

### ST3.2 — Migration Nx
```bash
yarn nx migrate @angular/core@19
```

**Packages non mis à jour automatiquement (correction manuelle) :**
- `@ngrx/*` → correction manuelle vers `19`
- `@ngrx/operators` → correction manuelle vers `19`
- `@ngrx/eslint-plugin` → correction manuelle vers `^19.0.0`
- `@angular/*` → Nx génère des versions fixes — utiliser `^19.0.0` pour cohérence
- `@angular-devkit/*`, `@schematics/angular` → versions inexistantes → utiliser `^19.0.0`
- `@nx/*` + `nx` → fixé à `19.8.14` (19.8.15 référençait des packages `@nrwl/*` inexistants)
- `zone.js` → correction manuelle de `0.14.10` vers `~0.15.0` (Angular 19 requiert 0.15.x)
- `jest-preset-angular` → correction manuelle de `14.1.0` vers `14.5.3`

### ST3.3 — Appliquer les codemods
```bash
yarn nx migrate --run-migrations
```

**3 migrations Angular 19 appliquées :**

#### `explicit-standalone-flag`
Ajoute `standalone: false` aux composants/directives/pipes déclarés dans un NgModule, et supprime `standalone: true` des composants qui sont standalone (car c'est désormais la valeur par défaut).

**Pourquoi ?** Angular 19 change la valeur par défaut de `standalone` de `false` à `true`. Pour éviter les erreurs de compilation, tous les composants NgModule doivent déclarer explicitement `standalone: false`.

**Fichiers mis à jour (29 fichiers) :**
- `libs/authentication/webapp/src/lib/login/login.component.ts`
- `libs/formations/webapp/training-module/src/lib/form-training-module/form-training-module.component.ts`
- `libs/webapp/template/src/lib/sidebar-controls/sidebar-controls.component.ts`
- `libs/webapp/template/src/lib/navigation/navigation.component.ts`
- `libs/webapp/template/src/lib/application/application.component.ts`
- `libs/webapp/user-interface/src/lib/avatar/avatar.component.ts`
- `libs/comptes/webapp/src/lib/account-form/account-form.component.ts`
- `libs/comptes/webapp/src/lib/profile-form/profile-form.component.ts`
- `libs/webapp/template/src/lib/page-controls/page-controls.component.ts`
- `libs/comptes/webapp/src/lib/page-accounts/page-accounts.component.ts`
- `libs/webapp/pages/src/lib/accounts/accounts.component.ts`
- `libs/webapp/pages/src/lib/admin-profiles/admin-profiles.component.ts`
- `libs/webapp/pages/src/lib/config-application/config-application.component.ts`
- `libs/webapp/pages/src/lib/connection/connection.component.ts`
- `libs/webapp/pages/src/lib/create-account/create-account.component.ts`
- `libs/webapp/widgets/src/lib/widget/widget.component.ts`
- `libs/webapp/pages/src/lib/user-profile/user-profile.component.ts`
- `libs/webapp/pages/src/lib/dashboard/dashboard.component.ts`
- `libs/webapp/pages/src/lib/formations/formations.component.ts`
- `libs/candidacy/webapp/candidacy/src/lib/create-password/create-password.component.ts`
- `libs/webapp/pages/src/lib/register-validation-page/register-validation-page.component.ts`
- `libs/webapp/pages/src/lib/training-modules/training-modules.component.ts`
- `libs/webapp/pages/src/lib/user-settings/user-settings.component.ts`
- `apps/izylearn/src/app/app.component.ts`
- `libs/website/pages/src/lib/form-inscription/form-inscription.component.ts`
- `libs/website/sections/src/lib/navbar/navbar.component.ts`
- `libs/website/pages/src/lib/inscription-page/inscription-page.component.ts`
- `libs/website/pages/src/lib/landing/landing.component.ts`
- `apps/website/src/app/app.component.ts`

#### `pending-tasks`
Renomme `ExperimentalPendingTasks` en `PendingTasks`. **Aucun changement** — non utilisé dans ce projet.

#### `provide-initializer`
Remplace `APP_INITIALIZER` par `provideAppInitializer()`. **Aucun changement** — non utilisé dans ce projet.

### ST3.4 — Correction browserTarget → buildTarget

**Problème** : Angular 19 a supprimé la propriété `browserTarget` dans les executors `dev-server` et `extract-i18n`. La propriété `buildTarget` est désormais obligatoire.

**Fichiers corrigés** :
- `apps/izylearn/project.json` — `serve.configurations.production`, `serve.configurations.development`, `extract-i18n.options`
- `apps/website/project.json` — `serve.configurations.production`, `serve.configurations.development`, `extract-i18n.options`

```json
// Avant (Angular 18)
"browserTarget": "izylearn:build:development"

// Après (Angular 19)
"buildTarget": "izylearn:build:development"
```

**Pourquoi ?** Angular 17 avait déprécié `browserTarget` au profit de `buildTarget` (nom plus générique depuis qu'Angular supporte plusieurs builders : browser, esbuild, SSR…). En Angular 19 l'ancienne propriété n'est plus reconnue.

---

## 4. Points d'attention pour les migrations suivantes

### `isolatedConfig` déprécié (Nx 19 → Nx 20)
Les apps NestJS utilisent `@nx/webpack:webpack` avec `isolatedConfig: false`. Ce flag est déprécié depuis Nx 19 et sera supprimé en Nx 20. Il faudra créer un `webpack.config.js` explicite pour chaque app NestJS lors de la migration Angular 19→20 + Nx 20.

### Nebular 16 = Angular 20
Le versioning Nebular suit Angular depuis la v12 : Nebular 15 = Angular 19, Nebular 16 = Angular 20.

### ESLint / typescript-eslint
Le projet reste en `eslint@8.46.0` + `@typescript-eslint@5.x`. Les warnings peer dependency ESLint sont non bloquants. La migration ESLint 8→9 + typescript-eslint 5→8 est prévue lors de la migration Angular 19→20.

### zone.js 0.15.x requis pour Angular 19
Changement majeur : zone.js `0.14.x` est incompatible avec Angular 19. La version `~0.15.0` est obligatoire.

### jest-preset-angular versioning
Ce package ne suit PAS le versioning Angular. Il a sa propre politique de versions :
- Angular 16/17 → jest-preset-angular 13.x
- Angular 18 → jest-preset-angular 14.1.x
- Angular 19 → jest-preset-angular 14.5.x (minimum)
