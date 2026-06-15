# Migration Angular 19 → 20 — Guide de référence

---

## 1. Pourquoi cette migration

Angular 20 introduit plusieurs changements importants :
- **Control Flow** : La migration automatique (`control-flow-migration`) convertit `*ngIf`/`*ngFor`/`*ngSwitch` vers la nouvelle syntaxe bloc `@if`/`@for`/`@switch` — syntaxe recommandée depuis Angular 17, les directives structurelles seront supprimées dans une version future
- **TypeScript 5.8** : nouvelle règle `TS2872` (expression toujours vraie) et `TS2873` (expression toujours fausse) — détecte les bugs de logique `||` dans les comparaisons
- **`moduleResolution: "bundler"`** : obligatoire pour résoudre correctement les secondary entry-points Angular (`@angular/core/rxjs-interop`, `@nebular/theme/services`, etc.)
- **Nebular 16** suit le versioning Angular : Nebular 16 = Angular 20
- **Nx 20** : migrations automatiques pour ESLint, Cypress, Jest

---

## 2. Versions cibles

| Package | Avant | Après |
|---|---|---|
| `@angular/*` | ^19.0.0 | ^20.0.0 |
| `@angular/cdk` | ^19.0.0 | ^20.0.0 |
| `@angular-devkit/*` | ^19.0.0 | ^20.0.0 |
| `@angular-eslint/*` | ^19.0.0 | ^20.0.0 |
| `@angular/cli` | ~19.2.0 | ~20.0.0 |
| `@nx/*` + `nx` | 19.8.14 | 20.8.4 |
| `@ngrx/*` | 19 | 20 |
| `@ngrx/operators` | 19 | 20 |
| `@ngrx/eslint-plugin` | ^19.0.0 | ^20.0.0 |
| `@nebular/theme` | 15.0.0 | 16.0.0 |
| `@nebular/eva-icons` | 15.0.0 | 16.0.0 |
| `typescript` | ~5.5.0 | ~5.8.0 |
| `jest-preset-angular` | 14.5.3 | 14.6.0 |
| `zone.js` | ~0.15.0 | ~0.15.0 (inchangé) |

---

## 3. Étapes réalisées

### ST4.1 — Dépendances manuelles dans package.json
- `typescript` → `~5.8.0`
- `@nebular/theme` → `16.0.0`
- `@nebular/eva-icons` → `16.0.0`
- `jest-preset-angular` → `14.6.0`

### ST4.2 — Migration Angular core
```bash
yarn nx migrate @angular/core@20
```

**Packages non mis à jour automatiquement (correction manuelle) :**
- `@ngrx/*` → correction manuelle vers `20`
- `@ngrx/operators` → correction manuelle vers `20`
- `@ngrx/eslint-plugin` → correction manuelle vers `^20.0.0`
- `@angular/cli` → la migration Nx a ensuite rétrogradé à `~19.2.0` → re-corrigé manuellement à `~20.0.0`

### ST4.3 — Appliquer les migrations Angular
```bash
yarn nx migrate --run-migrations
```

**6 migrations Angular 20 appliquées :**

#### `control-flow-migration`
Convertit la syntaxe directives structurelles vers la nouvelle syntaxe bloc Angular.

**Pourquoi ?** La syntaxe `@if`/`@for`/`@switch` est plus performante (pas de directive intermédiaire) et sera la seule supportée dans les futures versions. Elle est recommandée depuis Angular 17.

**Changements :**
- `*ngIf="condition"` → `@if (condition) { ... }`
- `*ngFor="let x of list"` → `@for (x of list; track x) { ... }`
- `NgIf`, `NgFor`, `NgSwitch` supprimés des `imports[]` des composants standalone

**21 fichiers mis à jour :**
- HTML: `training-modules.component.html`, `create-password.component.html`, `admin-profiles.component.html`, `page-accounts.component.html`, `page-controls.component.html`, `profile-form.component.html`, `account-form.component.html`, `avatar.component.html`, `navigation.component.html`, `form-training-module.component.html`, `form-inscription.component.html`
- TS: les `.component.ts` correspondants (suppression NgIf/NgFor des imports[])

#### `update-angular-ssr-imports-to-use-node-entry-point`
Aucun changement — `@angular/ssr` non utilisé dans ce projet.

#### `disable-angular-eslint-prefer-standalone`
#### `remove-angular-eslint-rules`
#### `add-localize-polyfill-to-targets`
Aucun changement.

### ST4.4 — Migration Nx vers 20
```bash
yarn nx migrate nx@20
yarn install
yarn nx migrate --run-migrations
```

**Migrations Nx 20 appliquées :**

- `jest.config.ts` : `getJestProjects()` → `getJestProjectsAsync()` (async pour de meilleures performances)
- `nx.json` : `useLegacyCache: true` ajouté (migration conserve l'ancien cache pour compatibilité, sera supprimé en Nx 21)
- 16 fichiers `.eslintrc.json` : règle `@angular-eslint/prefer-standalone` désactivée (non pertinente depuis qu'Angular 20 utilise standalone par défaut)
- `apps/izylearn-e2e/cypress.config.ts` + `apps/website-e2e/cypress.config.ts` : `experimentalSkipDomainInjection` → `injectDocumentDomain`

### ST4.5 — Corrections manuelles

#### `moduleResolution: "bundler"` dans `tsconfig.base.json`
**Problème** : Les migrations ne modifient pas `tsconfig.base.json`. Angular 20 requiert `"moduleResolution": "bundler"` pour résoudre les secondary entry-points.

**Correction** :
```json
// tsconfig.base.json — avant
"moduleResolution": "node"

// tsconfig.base.json — après
"moduleResolution": "bundler"
```

**Effet de bord** : `"bundler"` est incompatible avec `"module": "commonjs"` (NestJS). Solution : surcharger localement dans chaque `tsconfig.app.json` NestJS.

#### `moduleResolution: "node"` dans les 6 `tsconfig.app.json` NestJS

**Pourquoi ?** La règle TypeScript `TS5095` interdit `moduleResolution: "bundler"` lorsque `module` est `"commonjs"` (NestJS utilise CommonJS + webpack). Chaque app NestJS surcharge la valeur héritée.

**Fichiers corrigés** (`apps/api-auth`, `api-accounts`, `api-candidacy`, `api-training`, `api-review`, `mail`) :
```json
"compilerOptions": {
  "module": "commonjs",
  "moduleResolution": "node",   ← ajouté
  ...
}
```

#### Bugs TypeScript 5.8 — TS2872 / TS2873

**Problème** : TypeScript 5.8 ajoute des vérifications strictes sur les expressions logiques dans les comparaisons, détectant des bugs qui existaient silencieusement.

**Pattern erroné** : `k === ('avatar' || 'email' || 'username')` — `'avatar' || 'email'` évalue toujours à `'avatar'` → la comparaison ne teste qu'une seule valeur.

**Correction** : `k === 'avatar' || k === 'email' || k === 'username'`

**Fichiers corrigés** :
- `libs/relecture/webapp/reviewing/src/lib/review.interceptor.ts` — `request.method === ('POST' || 'PUT' || 'DELETE' || 'PATCH')` → `['POST', 'PUT', 'DELETE', 'PATCH'].includes(request.method)`
- `libs/shared/src/lib/models/src/lib/account.ts` — 2 occurrences
- `libs/shared/src/lib/models/src/lib/profiles.ts` — 4 occurrences
- `libs/shared/src/lib/models/src/lib/reviewing.ts` — 1 occurrence
- `libs/shared/src/lib/models/src/lib/users.ts` — 1 occurrence
- `libs/webapp/pages/src/lib/training-modules/training-modules.component.html` — `(undefined || null)` évalue toujours à `null` → remplacé par `!= null` / `== null` (opérateurs loose qui capturent `undefined` ET `null`)

### ST4.6 — Dockerfiles

**Fichiers mis à jour** : `apps/api-auth/dockerfile`, `apps/api-accounts/dockerfile`, `apps/api-candidacy/dockerfile`, `apps/api-training/dockerfile`, `apps/api-review/dockerfile` (no dockerfile), `apps/mail/dockerfile`, `dockerfiles/node_modules.dockerfile`

```dockerfile
# Avant
FROM node:18-alpine

# Après
FROM node:20-alpine
```

---

## 4. Points d'attention pour les migrations suivantes

### `isolatedConfig` toujours présent (Nx 20 → Nx 21)
Les apps NestJS utilisent encore `@nx/webpack:webpack` avec `isolatedConfig: false`. Ce flag est déprécié. Il faudra créer un `webpack.config.js` explicite pour chaque app NestJS.

### ESLint 8 → 9 (flat config) non migré
Le projet reste en `eslint@8.46.0` + `@typescript-eslint@5.x`. Les migrations Nx 20 n'ont pas converti les `.eslintrc.json` en `eslint.config.js`. C'est une tâche séparée pour Nx 21.

### Sass deprecations (website)
`material-kit.scss` utilise `@import`, `darken()`, `lighten()`, `abs()` avec `%` — dépréciés en Dart Sass 3. Non bloquant pour Angular 20, à traiter avant Dart Sass 3.

### jest-preset-angular versioning
Ce package ne suit PAS le versioning Angular :
- Angular 19 → jest-preset-angular 14.5.x
- Angular 20 → jest-preset-angular 14.6.x

### Nx Cloud
Le workspace n'est pas connecté à Nx Cloud (`code: 401`). Warning informatif, non bloquant.
