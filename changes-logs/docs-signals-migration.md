# Migration Angular Signals — Guide de référence

---

## 2. La règle générale

> **RxJS (Observable, BehaviorSubject)** → pour les appels HTTP et les flux en temps réel
> **Signal** → pour le state (données qu'on stocke et affiche)

Les appels `http.get()`, `http.post()` restent en RxJS.
Seule la **boîte de stockage** devient un signal.

---

## 3. Tableau de correspondance

| Avant (BehaviorSubject)              | Après (Signal)                        |
|--------------------------------------|---------------------------------------|
| `new BehaviorSubject<T>(valeur)`     | `signal<T>(valeur)`                   |
| `this._x$.next(valeur)`              | `this._x.set(valeur)`                 |
| `this._x$.getValue()`               | `this._x()`                           |
| `asObservable()`                     | `asReadonly()`                        |
| `x$: Observable<T>`                  | `x: Signal<T>`                        |
| `x$ \| async` dans le template       | `x()` dans le template                |
| `.subscribe((v) => this.x = v)`      | `x = this.service.x` (direct)         |
| `.pipe(map(x => transformer(x)))`    | `computed(() => x().map(...))`        |
| `ngOnDestroy` + `unsubscribe()`      | supprimés (plus nécessaires)          |

---

## 4. Lire la valeur d'un signal

```ts
// Dans le TypeScript
const valeur = this.monSignal()   // ← les parenthèses donnent la valeur

// Dans le template HTML
*ngFor="let item of maListe()"    // ← pareil, des parenthèses
{{ monTexte() }}
*ngIf="maCondition()"
```

---

## 5. Les 3 APIs signal

### `signal()` — boîte modifiable (privée dans le service)

```ts
private _modules = signal<TrainingModules>([])

// Modifier la valeur
this._modules.set(result)

// Exposer en lecture seule
readonly modules = this._modules.asReadonly()
```

### `computed()` — signal dérivé (valeur calculée à partir d'autres signals)

Équivalent de `.pipe(map(...))` pour les Observables.
Recalcule automatiquement quand le signal source change.

```ts
// Filtrer une liste (exemple réel du projet)
readonly accounts = computed(() =>
  this.s_repo.accounts().filter((a) => a.uuid !== this.s_auth.loggedUser?.uuid)
)
```

### `effect()` — effet de bord (réagir à un changement de signal)

À utiliser quand on veut **faire quelque chose** quand un signal change
(ex: sauvegarder dans localStorage).

```ts
effect(() => {
  localStorage.setItem('logged_user', JSON.stringify(this._loggedUser()))
})
```

---

## 6. Pattern complet — service + composant

### Dans le service

```ts
import { Injectable, signal } from '@angular/core'

@Injectable({ providedIn: 'root' })
export class MonService {
  // Boîte privée modifiable
  private _items = signal<Items>([])

  // Exposé en lecture seule pour les composants
  readonly items = this._items.asReadonly()

  loadItems() {
    this.http.get<Items>('/api/items').subscribe({
      next: (result) => this._items.set(result)  // ← .set() remplace .next()
    })
  }
}
```

### Dans le composant

```ts
import { Component, Signal } from '@angular/core'

@Component({ ... })
export class MonComponent {
  // Lecture directe du signal — plus de subscribe !
  items: Signal<Items> = this.monService.items

  constructor(private monService: MonService) {}
  // Pas besoin de ngOnDestroy ni de Subscription
}
```

### Dans le template

```html
<!-- Plus de | async -->
<li *ngFor="let item of items()">{{ item.name }}</li>
```

---

## 7. Cas `computed()` — valeur dérivée

Quand on a besoin d'une valeur **transformée** à partir d'un signal :

```ts
// AVANT — Observable filtré
readonly accounts$ = this.s_repo.accounts$.pipe(
  map((accounts) => accounts.filter((a) => a.uuid !== this.loggedUser?.uuid))
)
// Template : *ngFor="let a of accounts$ | async"

// APRÈS — computed signal
readonly accounts = computed(() =>
  this.s_repo.accounts().filter((a) => a.uuid !== this.loggedUser?.uuid)
)
// Template : *ngFor="let a of accounts()"
```

---

## 8. Fuite mémoire — pourquoi les signals règlent ça

Avec RxJS, si on s'abonnait sans se désabonner, la subscription restait active
même après destruction du composant → fuite mémoire.

```ts
// DANGEREUX — pas de unsubscribe
this.monService.data$.subscribe((data) => this.data = data)

// SAFE mais verbeux — il fallait gérer ngOnDestroy
private sub = this.monService.data$.subscribe(...)
ngOnDestroy() { this.sub.unsubscribe() }

// AVEC SIGNALS — aucun risque, aucun cleanup nécessaire
data = this.monService.data  // lecture directe, rien à désabonner
```

---

## 9. Ce qui reste en RxJS (ne pas migrer)

- Appels HTTP : `this.http.get(...)`, `this.http.post(...)` → retournent des Observables, c'est normal
- `concatMap`, `combineLatest`, `lastValueFrom` dans les appels HTTP → gardés
- `catchError`, `map` dans les pipes HTTP → gardés

**Seule la boîte de stockage** (BehaviorSubject) devient un signal.
Les tuyaux (RxJS operators) qui traitent des flux HTTP restent.
