# Migration Angular 17 → 18 — Guide de référence

---

## 1. Pourquoi cette migration

Angular 18 introduit plusieurs changements importants :
- **`provideHttpClient()`** devient la méthode recommandée — `HttpClientModule` est déprécié
- **TypeScript** : version minimale portée à 5.4
- **`concatLatestFrom`** déplacé de `@ngrx/effects` vers le nouveau package `@ngrx/operators`
- Renforcement du type checking dans les templates (notamment `[(ngModel)]`)
- Zone.js reste en 0.14.x, aucun changement requis

---

## 2. Versions cibles

| Package | Avant | Après |
|---|---|---|
| `@angular/*` | 17.3.9 | ^18.0.0 |
| `@angular/cdk` | ^18.0.0 | ^18.0.0 (inchangé) |
| `@angular-devkit/*` | ^18.0.0 | ^18.0.0 (inchangé) |
| `@angular-eslint/*` | 17.3.0 | ^18.0.0 |
| `@nx/*` + `nx` | 17.3.2 | 18.3.2 |
| `@ngrx/*` | 17 | 18 |
| `@ngrx/operators` | absent | 18 (nouveau package) |
| `@ngrx/eslint-plugin` | ^17.0.0 | ^18.0.0 |
| `@nebular/theme` | 13.0.0 | 14.0.0 |
| `@nebular/eva-icons` | 13.0.0 | 14.0.0 |
| `typescript` | 5.2.2 | 5.4.5 |
| `jest-preset-angular` | 13.1.6 | 14.1.0 |
| `zone.js` | 0.14.10 | 0.14.10 (inchangé) |

---

## 3. Étapes réalisées

### ST2.1 — Dépendances manuelles dans package.json
- `typescript` → `5.4.5`
- `@nebular/theme` → `14.0.0`
- `@nebular/eva-icons` → `14.0.0`

### ST2.2 — Migration Nx
```bash
yarn nx migrate @angular/core@18
```

**Packages non mis à jour automatiquement (correction manuelle) :**
- `@ngrx/*` → correction manuelle vers `18`
- `@ngrx/operators` → nouveau package à ajouter (`18`)
- `@ngrx/eslint-plugin` → correction manuelle vers `^18.0.0`
- `@angular/*` → Nx génère des versions fixes — utiliser `^18.0.0` pour cohérence
- `@angular-devkit/*`, `@schematics/angular` → versions inexistantes → utiliser `^18.0.0`
- `jest-preset-angular` → Nx ne le met pas à jour, correction manuelle vers `14.1.0`
- `@nx/*` + `nx` → Nx se met à `18.3.2`

### ST2.3 — Appliquer les codemods
```bash
yarn nx migrate --run-migrations
```

**Fichiers modifiés automatiquement par le codemod `migration-http-providers` :**
- `libs/webapp/notifications/src/lib/notif-toast.interceptor.ts`
- `libs/relecture/webapp/reviewing/src/lib/review.interceptor.ts`
- `libs/authentication/webapp/src/lib/authentication-webapp.module.ts`
- `libs/authentication/webapp/src/lib/tokenizer.interceptor.ts`
- `libs/website/pages/src/lib/form-inscription/form-inscription.component.ts`

**Pourquoi ?** Angular 18 déprécie `HttpClientModule` en faveur de `provideHttpClient()`. Le codemod remplace automatiquement les imports dans les modules et intercepteurs.

**Problème sur form-inscription** : le codemod a laissé un état invalide — il a inséré un commentaire TODO directement dans le tableau `imports` du composant standalone au lieu de retirer `HttpClientModule`. Correction manuelle : supprimer `HttpClientModule` du tableau `imports` et nettoyer l'import vide `import {} from '@angular/common/http'`.

### ST2.4 — Correction concatLatestFrom

**Problème** : NgRx 18 a déplacé `concatLatestFrom` du package `@ngrx/effects` vers le nouveau package `@ngrx/operators`. L'import doit être corrigé dans tous les fichiers d'effets qui l'utilisaient.

**Fichiers corrigés** :
- `libs/authentication/webapp/src/lib/store/auth.effects.ts`
- `libs/formations/webapp/training-module/src/lib/store/modules.effects.ts`

```ts
// Avant (NgRx 16/17)
import { Actions, concatLatestFrom, createEffect, ofType } from '@ngrx/effects'

// Après (NgRx 18)
import { Actions, createEffect, ofType } from '@ngrx/effects'
import { concatLatestFrom } from '@ngrx/operators'
```

**Correction TypeScript** : paramètre `m` dans `modules.effects.ts` était implicitement `any` (TypeScript 5.4 plus strict) → ajout du type explicite `(m: TrainingModule)`.

### ST2.5 — Vérifications breaking changes ✅ Tous négatifs
- `async` importé depuis `@angular/core` dans les specs → non utilisé (tous les fichiers utilisent `jest-preset-angular/setup-jest`)
- `StateKey` / `TransferState` depuis `@angular/platform-browser` → non utilisés
- Guards retournant `UrlTree` → `available.guard.ts` retourne `Observable<boolean>`, `pages-account-logged.guard.ts` retourne `boolean` en pratique
- `providers` dans les `app.component.ts` → non présents dans les deux apps
- `[(ngModel)]` dans les templates → présent dans 6 composants mais aucune erreur au build

---

## 4. Points d'attention pour les migrations suivantes

### @ngrx/operators
Depuis NgRx 17, `concatLatestFrom` est dans `@ngrx/operators`. Ce package doit être ajouté explicitement dans `package.json` — `nx migrate` ne l'ajoute pas automatiquement.

### Versions "inexistantes" générées par Nx
Même problème que pour Angular 17→18 : `@angular/cdk`, `@angular-devkit/*`, `@schematics/angular` ont leur propre versioning patch. Toujours utiliser des ranges `^X.0.0`.

### jest-preset-angular
Ce package ne suit PAS le versioning Angular. Il a sa propre politique de versions :
- Angular 16 → jest-preset-angular 13.x
- Angular 17 → jest-preset-angular 13.x (compatible)
- Angular 18 → jest-preset-angular 14.x (requis)
- Angular 19 → jest-preset-angular 14.x (à vérifier)

### ESLint / typescript-eslint
Le projet reste en `eslint@8.46.0` + `@typescript-eslint@5.x`. Les warnings peer dependency ESLint sont non bloquants pour le build Angular. La migration ESLint 8→9 + typescript-eslint 5→8 est prévue lors de la migration Angular 19→20.
