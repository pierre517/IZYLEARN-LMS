# Migration Angular 16 → 17 — Guide de référence

---

## 1. Pourquoi cette migration

Angular 17 est une version majeure qui introduit plusieurs changements importants :
- **Performance** : optimisations du compilateur et du moteur de rendu
- **Nettoyage d'API** : suppression de `signal.mutate()`, dépréciation de certaines propriétés sur `Router`
- **Node.js** : version minimale portée à 18.13.0
- **TypeScript** : version minimale portée à 5.2
- **Zone.js** : mise à jour vers 0.14.x requise

---

## 2. Versions cibles

| Package | Avant | Après |
|---|---|---|
| `@angular/*` | 16.2.12 | 17.3.9 |
| `@angular/cdk` | 16.2.14 | ^18.0.0 |
| `@angular-devkit/*` | 16.2.14 | ^18.0.0 |
| `@angular-eslint/*` | 16.0.3 | 17.3.0 |
| `@angular/cli` | ~16.2.0 | ~17.3.0 |
| `@schematics/angular` | 16.2.14 | ^18.0.0 |
| `@nx/*` + `nx` | 17.0.0 | 17.3.2 |
| `@ngrx/*` | 16 | 17 |
| `@ngrx/eslint-plugin` | ^16.3.0 | ^17.0.0 |
| `@nebular/theme` | 12.0.0 | 13.0.0 |
| `@nebular/eva-icons` | 12.0.0 | 13.0.0 |
| `typescript` | 5.1.6 | 5.2.2 |
| `zone.js` | 0.13.3 | 0.14.10 |

---

## 3. Étapes réalisées

### ST1.1 — Dépendances manuelles dans package.json
Avant de lancer `nx migrate`, on met à jour manuellement les packages que Nx ne gère pas :
- `zone.js` → `0.14.10`
- `typescript` → `5.2.2`
- `@nebular/theme` → `13.0.0`
- `@nebular/eva-icons` → `13.0.0`

**Pourquoi manuellement ?** `nx migrate` ne connaît pas Nebular (bibliothèque tierce). Si on le laisse faire, Nebular reste en v12 alors qu'Angular est en v17 — mismatch incompatible.

### ST1.2 — Migration Nx
```bash
yarn nx migrate @angular/core@17
```
Cette commande met à jour `@angular/*`, `@angular-devkit/*`, `@angular/cli`, les plugins `@nx/*` dans `package.json` et génère `migrations.json`.

**Packages non mis à jour automatiquement par Nx (correction manuelle nécessaire) :**
- `@ngrx/*` → Nx ne gère pas NgRx, correction manuelle vers `17`
- `@ngrx/eslint-plugin` → correction manuelle vers `^17.0.0`
- `@angular/cdk` → version inexistante générée par Nx, corriger avec `^18.0.0`
- `@angular-devkit/*` → même problème, corriger avec `^18.0.0`
- `@angular-eslint/*` → même problème
- `@schematics/angular` → même problème
- `@nx/*` → Nx s'est mis à jour en `17.0.0`, mais Angular est en `17.3.x` → aligner sur `17.3.2`

### ST1.3 — Corriger les project.json des apps NestJS

**Problème** : les `project.json` des 6 apps NestJS utilisaient encore l'ancien namespace `@nrwl/webpack:webpack`. Nx 17 a renommé tous ses packages de `@nrwl/*` vers `@nx/*`. De plus, `@nx/webpack:webpack` requiert soit `isolatedConfig: false` soit un `webpack.config.js` explicite.

**Fichiers corrigés** (apps/api-accounts, api-auth, api-review, api-training, mail, api-candidacy) :
```json
// Avant
"executor": "@nrwl/webpack:webpack",
"options": {
  "target": "node",
  "compiler": "tsc",
  ...
}

// Après
"executor": "@nx/webpack:webpack",
"options": {
  "target": "node",
  "compiler": "tsc",
  "isolatedConfig": false,
  ...
}
```

### ST1.4 — Appliquer les codemods
```bash
yarn nx migrate --run-migrations
```
Résultat : aucun codemod nécessaire — le code était déjà compatible Angular 17.

### ST1.5 — Vérifications breaking changes ✅ Tous négatifs
- `signal.mutate()` → non utilisé
- Imports `zone.js/bundles/*` ou `zone.js/dist/*` → non utilisés (tous les fichiers utilisent `import 'zone.js'`)
- `AnimationDriver.NOOP` → non utilisé
- `canceledNavigationResolution`, `paramsInheritanceStrategy` sur Router → non utilisés
- `ngSwitch` / `*ngSwitchCase` → non utilisés
- `redirectTo` absolus → non utilisés
- `RouterModule.forRoot` avec options problématiques → seules `onSameUrlNavigation` et `useHash` utilisées (toutes deux encore valides)
- Imports zone.js dans test-setup.ts → non présents (uniquement `jest-preset-angular/setup-jest`)

---

## 4. Points d'attention pour les migrations suivantes

### Règle Nebular + Angular
Nebular suit le versioning Angular : Nebular 13 = Angular 17, Nebular 14 = Angular 18, Nebular 15 = Angular 19, Nebular 16 = Angular 20. **Les deux doivent monter en même temps à chaque palier.**

### Versions "inexistantes" générées par Nx
`nx migrate` génère parfois des versions qui n'existent pas sur npm (ex: `@angular/cdk@18.3.9`, `@angular-devkit/build-angular@17.3.9`). Ces packages ont leur propre versioning patch indépendant de `@angular/core`. Toujours utiliser des ranges `^X.0.0` pour ces packages.

### namespace @nrwl → @nx
Depuis Nx 15+, tous les packages `@nrwl/*` ont été renommés `@nx/*`. Si des `project.json` utilisent encore `@nrwl/webpack:webpack` ou similaire, les corriger en `@nx/webpack:webpack`.

