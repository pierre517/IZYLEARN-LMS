# Migration NgRx Store — Guide de référence

---

## 1. Pourquoi NgRx Store

Avant la migration, chaque service Angular gérait à la fois le **state** (signal) et les **appels HTTP**.
Cette approche fonctionne pour des applications simples, mais crée des problèmes à mesure que l'app grandit :
- Plusieurs composants modifient le même state de façon concurrente
- L'ordre des effets de bord (HTTP → mise à jour) est difficile à tracer
- Impossible de déboguer l'historique des changements

NgRx Store impose un flux unidirectionnel strict :

```
Composant → dispatch(action) → Reducer → Store → selectSignal() → Composant
                                    ↓
                                 Effect → HTTP → dispatch(actionSuccess)
```

Un seul sens. Pas d'ambiguïté sur qui a modifié quoi et quand.

---

## 2. Les 4 pièces d'un feature store

### Action — décrire ce qui se passe

Une action = un événement. Elle ne fait rien par elle-même, elle annonce.

```ts
// Avec createActionGroup (pattern recommandé NgRx 16)
import { createActionGroup, emptyProps, props } from '@ngrx/store'

export const repositoryActions = createActionGroup({
  source: 'Repository',
  events: {
    'Load Accounts': emptyProps(),                          // pas de données
    'Load Accounts Success': props<{ accounts: Accounts }>(), // avec données
    'Load Accounts Failure': props<{ error: string }>(),
    'Upsert Account': props<{ account: Account }>(),
  }
})
```

`createActionGroup` génère automatiquement les types TypeScript et les créateurs d'actions :
- `repositoryActions.loadAccounts()` → action sans payload
- `repositoryActions.loadAccountsSuccess({ accounts })` → action avec payload
- `repositoryActions.upsertAccount({ account })` → action avec payload

**Convention de nommage :** source en PascalCase, événements en Title Case avec des espaces.
NgRx génère les méthodes camelCase automatiquement.

---

### Reducer — mettre à jour le state

Le reducer est une **fonction pure** : même entrée → même sortie, sans effet de bord.
Il reçoit l'état courant + l'action, et retourne le nouvel état.

```ts
import { createFeature, createReducer, on } from '@ngrx/store'
import { Accounts, Profiles } from '@izylearn/shared/models'
import { repositoryActions } from './repository.actions'

interface RepositoryState {
  accounts: Accounts
  profiles: Profiles
  loading: boolean
}

const initialState: RepositoryState = {
  accounts: [],
  profiles: [],
  loading: false,
}

export const repositoryFeature = createFeature({
  name: 'repository',
  reducer: createReducer(
    initialState,
    on(repositoryActions.loadAccounts, (state): RepositoryState =>
      ({ ...state, loading: true })
    ),
    on(repositoryActions.loadAccountsSuccess, (state, { accounts }): RepositoryState =>
      ({ ...state, accounts, loading: false })
    ),
    on(repositoryActions.loadAccountsFailure, (state): RepositoryState =>
      ({ ...state, loading: false })
    ),
  )
})
```

**Règle ESLint active :** le type de retour explicite `: RepositoryState` est **obligatoire**
sur chaque arrow function dans `on()` (`@ngrx/on-function-explicit-return-type`).

**`createFeature`** génère automatiquement les selectors depuis l'interface :
- `repositoryFeature.selectAccounts` → `Signal<Accounts>`
- `repositoryFeature.selectProfiles` → `Signal<Profiles>`
- `repositoryFeature.selectLoading` → `Signal<boolean>`
- `repositoryFeature.selectRepositoryState` → `Signal<RepositoryState>` (état complet)

---

### Effect — gérer les effets de bord (HTTP)

Les effects écoutent les actions et peuvent en dispatcher de nouvelles.
On utilise le pattern **functional effects** (NgRx 15.2+, recommandé en v16).

```ts
import { inject } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Actions, ROOT_EFFECTS_INIT, createEffect, ofType } from '@ngrx/effects'
import { catchError, map, of, switchMap } from 'rxjs'
import { repositoryActions } from './repository.actions'

// Chargement au démarrage
export const init$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(ROOT_EFFECTS_INIT),           // ← action interne NgRx, déclenchée 1 fois au boot
      map(() => repositoryActions.loadAccounts())
    ),
  { functional: true }
)

// Appel HTTP
export const loadAccounts$ = createEffect(
  (actions$ = inject(Actions), http = inject(HttpClient)) =>
    actions$.pipe(
      ofType(repositoryActions.loadAccounts),
      switchMap(() =>
        http.get<Accounts>('/api/accounts').pipe(
          map((accounts) => repositoryActions.loadAccountsSuccess({ accounts })),
          catchError(() => of(repositoryActions.loadAccountsFailure({ error: 'Erreur' })))
        )
      )
    ),
  { functional: true }
)

// Export sous forme d'objet pour provideEffects()
export const repositoryEffects = { init$, loadAccounts$ }
```

**Pourquoi `switchMap` ici ?** Si `loadAccounts` est dispatché plusieurs fois rapidement,
`switchMap` annule la requête précédente et ne garde que la dernière.
Pour des mutations (POST, DELETE) on utilise `concatMap` ou `exhaustMap` selon le besoin.

**`catchError` doit être dans le pipe intérieur** (celui du HTTP), pas dans le pipe extérieur.
Sinon, une erreur tuerait l'effect entier et il ne réagirait plus aux actions suivantes.

---

### Selectors — lire le state dans les composants

Avec `createFeature`, les selectors sont générés automatiquement :

```ts
// Dans le composant
import { Store } from '@ngrx/store'
import { repositoryFeature } from '@izylearn/webapp/repository'

export class MonComposant {
  private store = inject(Store)

  // selectSignal() retourne un Signal<T> — utilisable directement dans le template
  accounts = this.store.selectSignal(repositoryFeature.selectAccounts)
  loading = this.store.selectSignal(repositoryFeature.selectLoading)
}
```

```html
<!-- Template — comme un signal normal -->
<li *ngFor="let account of accounts()">{{ account.name }}</li>
<div *ngIf="loading()">Chargement...</div>
```

---

## 3. Tableau de correspondance

| Avant (service avec signal)                        | Après (NgRx Store)                                       |
|----------------------------------------------------|----------------------------------------------------------|
| `private _items = signal<Items>([])`               | State dans le reducer `items: Items`                     |
| `readonly items = this._items.asReadonly()`        | `store.selectSignal(feature.selectItems)`                |
| `this._items.set(result)` dans le service          | `store.dispatch(loadItemsSuccess({ items: result }))`    |
| `this.http.get(...)` dans le service               | `createEffect(...)` dans le fichier effects              |
| `this.service.add(item)` dans le composant         | `store.dispatch(addItem({ item }))` dans le composant    |
| `loadDatas()` appelé dans le constructeur          | `init$` effect qui écoute `ROOT_EFFECTS_INIT`            |
| `lastValueFrom(this.http.post(...).then(...))`      | Effect + écoute `addItemSuccess` avec `take(1)`          |

---

## 4. Enregistrement dans main.ts

Pour une app `bootstrapApplication` (standalone) :

```ts
import { provideStore, provideState } from '@ngrx/store'
import { provideEffects } from '@ngrx/effects'
import { provideStoreDevtools } from '@ngrx/store-devtools'
import { repositoryFeature } from '@izylearn/webapp/repository'
import { repositoryEffects } from '@izylearn/webapp/repository'

bootstrapApplication(AppComponent, {
  providers: [
    provideStore(),                           // ← store global, une seule fois
    provideState(repositoryFeature),          // ← enregistre le slice 'repository'
    provideEffects(repositoryEffects),        // ← enregistre les effects
    provideStoreDevtools({ maxAge: 25, logOnly: environment.production }),
  ]
})
```

**`provideStore()`** — une seule fois, initialise le store global.
**`provideState()`** — une fois par feature, enregistre le slice dans le store.
**`provideEffects()`** — une fois par feature, enregistre les effects.

---

## 5. Cas avancé — lire le state dans un effect (`concatLatestFrom`)

Quand un effect a besoin d'une valeur du store en plus de l'action :

```ts
import { concatLatestFrom } from '@ngrx/effects'  // ← depuis @ngrx/effects, PAS rxjs

export const addModule$ = createEffect(
  (actions$ = inject(Actions), store = inject(Store), http = inject(HttpClient)) =>
    actions$.pipe(
      ofType(modulesActions.addModule),
      concatLatestFrom(() => store.select(authFeature.selectLoggedUser)), // factory function obligatoire
      switchMap(([{ module, reviewers }, loggedUser]) => {
        // loggedUser est disponible ici
        const data = reviewers.length === 0
          ? module
          : { author: loggedUser?.uuid ?? '', reviewers, reviewable: module }
        return http.post('/api/modules', data).pipe(
          map(() => modulesActions.addModuleSuccess()),
          catchError(() => of(modulesActions.addModuleFailure({ error: '...' })))
        )
      })
    ),
  { functional: true }
)
```

**Pourquoi `concatLatestFrom` et pas `withLatestFrom` (RxJS) ?**
`concatLatestFrom` est recommandé en NgRx 16 pour les performances : le selector
ne s'évalue que lorsque l'action correcte est reçue, pas en permanence.

**Pourquoi une factory function `() => store.select(...)` ?**
`concatLatestFrom` attend une fonction, pas un Observable directement.
Sans les parenthèses `() =>`, TypeScript génère une erreur de type.

**Double `concatLatestFrom` (deux valeurs du store) :**

```ts
concatLatestFrom(() => store.select(authFeature.selectLoggedUser)),
concatLatestFrom(() => store.select(modulesFeature.selectModules)),
switchMap(([[{ module, reviewers }, loggedUser], modules]) => { ... })
// Destructuring : [[action, loggedUser], modules]
```

---

## 6. Cas — fermeture de dialogue après confirmation serveur

Quand un composant doit attendre la confirmation de l'effect avant d'agir :

```ts
import { Actions, ofType } from '@ngrx/effects'
import { take } from 'rxjs'

export class FormComponent {
  private store = inject(Store)
  private actions$ = inject(Actions)
  protected dialogRef = inject<NbDialogRef<any>>(NbDialogRef)

  create() {
    this.store.dispatch(modulesActions.addModule({ module: this.module, reviewers: this.reviewers }))
    this.actions$.pipe(
      ofType(modulesActions.addModuleSuccess, modulesActions.addModuleFailure), // ← les deux cas
      take(1)   // ← se désabonne après le premier événement reçu
    ).subscribe(() => {
      this.clear()
      this.dialogRef.close()
    })
  }
}
```

`take(1)` garantit que la subscription se ferme après le premier événement — pas de fuite mémoire.
On écoute **succès ET échec** pour reproduire le comportement d'un `.then()` qui se déclenche
dans tous les cas.

---

## 7. Cas — rechargement après mutation (API retourne un booléen)

Quand l'API ne retourne pas l'objet créé/supprimé mais juste un booléen,
on ne peut pas mettre à jour le state localement. On recharge tout :

```ts
// Effect qui écoute le succès d'un ajout et redispatche un rechargement
export const reloadAfterAdd$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(modulesActions.addModuleSuccess),
      map(() => modulesActions.loadModules())   // ← redéclanche le chargement HTTP
    ),
  { functional: true }
)
```

Cette approche garde chaque effect avec **une seule responsabilité** :
`addModule$` fait le POST, `reloadAfterAdd$` déclenche le GET.

---

## 8. Structure des fichiers store dans ce projet

```
libs/[feature]/webapp/src/lib/store/
  [feature].actions.ts    ← createActionGroup
  [feature].reducer.ts    ← createFeature + createReducer
  [feature].effects.ts    ← functional effects + export objet
```

Export depuis `index.ts` :

```ts
export * from './lib/store/[feature].actions'
export * from './lib/store/[feature].effects'
export * from './lib/store/[feature].reducer'
```

---

## 9. Features migrées dans ce projet

| Feature store | Slice | Services supprimés |
|---|---|---|
| `repositoryFeature` | `repository` | `IzyRepositoryService` (HTTP pur conservé) |
| `authFeature` | `auth` | `AuthStateService`, `AuthService` |
| `modulesFeature` | `modules` | `TrainingModuleService` (partiellement — `clearModule()` conservé) |
| `inscriptionFeature` | `inscription` | `InscriptionService` |

**Non migrés (intentionnel) :**
- `RegisterValidationService` — flux one-shot (validation token email), pas de state partagé persisté
- `RelectureWebappReviewingRepositoryService` — hors périmètre de la migration 4
