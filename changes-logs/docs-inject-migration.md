# Migration Angular inject() — Guide de référence

---

## 1. Pourquoi inject()

Avant Angular 14, la seule façon d'injecter une dépendance était via le constructeur :

```ts
constructor(private http: HttpClient, private router: Router) {}
```

Depuis Angular 14, `inject()` est une API stable qui permet de déclarer les dépendances
directement comme **initialiseurs de propriété**, au niveau du champ de classe.

Avantages concrets :
- La dépendance est déclarée là où elle est utilisée, pas dans un constructeur séparé
- Le constructeur disparaît quand il était vide (cas le plus fréquent)
- La lisibilité s'améliore dans les classes avec beaucoup de dépendances
- Cohérent avec les autres APIs modernes Angular (`signal()`, `computed()`, `input()`)

---

## 2. Tableau de correspondance

| Avant (constructeur)                             | Après (inject())                              |
|--------------------------------------------------|-----------------------------------------------|
| `constructor(private x: MonService) {}`          | `private x = inject(MonService)`              |
| `constructor(protected x: NbDialogRef<any>) {}`  | `protected x = inject<NbDialogRef<any>>(NbDialogRef)` |
| `@Inject(APP_CONFIG) private cfg: any`           | `private cfg = inject<any>(APP_CONFIG)`       |
| constructeur vide `{}`                           | supprimé entièrement                          |
| constructeur avec corps                          | `constructor() { /* corps conservé */ }`      |
| paramètre sans modificateur `x: MonService`      | `private x = inject(MonService)`              |

---

## 3. Les deux contextes valides

`inject()` ne peut être appelé que dans un **contexte d'injection**, c'est-à-dire
pendant la phase de construction de la classe par le système DI d'Angular.

```ts
// ✅ Initialiseur de propriété (field initializer)
private x = inject(MonService)

// ✅ Corps du constructeur
constructor() {
  this.x = inject(MonService)  // valide mais inhabituel
}

// ❌ Méthode de classe
monMethode() {
  const x = inject(MonService)  // ERREUR : trop tard, la classe est déjà instanciée
}

// ❌ Lifecycle hook
ngOnInit() {
  const x = inject(MonService)  // ERREUR : hors du contexte d'injection
}
```

> Référence : https://angular.dev/api/core/inject

---

## 4. La règle d'ordre (ORDER MATTERS)

Les initialiseurs de propriété s'exécutent **dans l'ordre de déclaration** dans la classe.
Si une propriété B référence `this.A` dans son initialiseur, A doit être déclaré avant B.

```ts
// ❌ Problème : AUTH_SERVICE utilise this.appConfig, mais appConfig est déclaré après
private AUTH_SERVICE = this.appConfig.apiAuthBaseURL  // ← this.appConfig est undefined ici
private appConfig = inject<any>(APP_CONFIG)

// ✅ Correct : appConfig déclaré en premier
private appConfig = inject<any>(APP_CONFIG)
private AUTH_SERVICE = this.appConfig.apiAuthBaseURL  // ← this.appConfig est défini ✓
```

Cette règle s'applique partout où un champ dépend d'un service injecté dans son initialiseur.
Elle ne s'applique pas aux méthodes ni au corps du constructeur (qui s'exécutent après tous les initialiseurs).

---

## 5. Cas du constructeur vide

Quand le constructeur ne contient que des paramètres sans corps (accolades vides), il disparaît entièrement.

```ts
// AVANT
export class MonComponent {
  constructor(
    private s_repo: IzyRepositoryService,
    protected dialog: NbDialogRef<any>
  ) {}
}

// APRÈS
export class MonComponent {
  private s_repo = inject(IzyRepositoryService)
  protected dialog = inject<NbDialogRef<any>>(NbDialogRef)
}
```

---

## 6. Cas du constructeur avec corps

Quand le constructeur contient du code, le corps est conservé. Les paramètres deviennent
des propriétés via `inject()`, et les références aux paramètres locaux deviennent `this.xxx`.

```ts
// AVANT
export class NavigationComponent {
  constructor(
    private s_auth: AuthStateService,
    s_menuitem: NbMenuService,       // ← pas de modificateur : variable locale dans le corps
    private router: Router
  ) {
    this.user = s_auth.getLoggedUser()
    s_menuitem.onItemClick().subscribe(...)
  }
}

// APRÈS
export class NavigationComponent {
  private s_auth = inject(AuthStateService)
  private s_menuitem = inject(NbMenuService)   // ← devient une propriété
  private router = inject(Router)
  constructor() {
    this.user = this.s_auth.getLoggedUser()    // ← this. ajouté
    this.s_menuitem.onItemClick().subscribe(...) // ← this. ajouté
  }
}
```

---

## 7. Cas du token `@Inject()`

L'ancienne syntaxe `@Inject(TOKEN)` pour injecter un token (non-classe) se remplace
par `inject<T>(TOKEN)` avec le type générique.

```ts
// AVANT
constructor(@Inject(APP_CONFIG) private appConfig: any) {}

// APRÈS
private appConfig = inject<any>(APP_CONFIG)
```

---

## 8. Cas NbDialogRef (token de classe sans provider global)

`NbDialogRef` est injecté avec le type en générique et la classe comme token :

```ts
protected dialog = inject<NbDialogRef<any>>(NbDialogRef)
```

---

## 9. Pattern complet — service

```ts
// AVANT
@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private AUTH_SERVICE = this.appConfig.apiAuthBaseURL

  constructor(
    @Inject(APP_CONFIG) private appConfig: any,
    private http: HttpClient,
    private router: Router,
    private dialog: NbDialogService
  ) {}
}

// APRÈS — appConfig en premier car AUTH_SERVICE l'utilise dans son initialiseur
@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private appConfig = inject<any>(APP_CONFIG)
  private http = inject(HttpClient)
  private router = inject(Router)
  private dialog = inject(NbDialogService)
  private AUTH_SERVICE = this.appConfig.apiAuthBaseURL
}
```

---

## 10. Pattern complet — composant avec propriété dépendante

```ts
// AVANT
export class SidebarControlsComponent {
  items: NbMenuItem[] = [
    {
      hidden: !this.s_auth.asFeature('MANAGE_APPLICATION'),  // ← this.s_auth utilisé ici
      ...
    },
  ]
  constructor(
    private s_auth: AuthStateService,
    s_menu: NbMenuService,
    s_dialog: NbDialogService
  ) {
    s_menu.onItemClick().subscribe(...)
  }
}

// APRÈS — s_auth obligatoirement avant items
export class SidebarControlsComponent {
  private s_auth = inject(AuthStateService)   // ← DOIT être avant items
  private s_menu = inject(NbMenuService)
  private s_dialog = inject(NbDialogService)
  items: NbMenuItem[] = [
    {
      hidden: !this.s_auth.asFeature('MANAGE_APPLICATION'),  // ← s_auth défini ✓
      ...
    },
  ]
  constructor() {
    this.s_menu.onItemClick().subscribe(...)
  }
}
```

---

## 11. Checklist de migration

Pour chaque classe à migrer :

1. **Lire le constructeur** — noter les paramètres et s'il y a un corps
2. **Repérer les champs** qui utilisent `this.<service>` dans leur initialiseur → ils déterminent l'ordre
3. **Déclarer les `inject()`** en premier (dans l'ordre requis par la règle d'ordre)
4. **Si le constructeur est vide** → le supprimer
5. **Si le constructeur a un corps** → remplacer la signature par `constructor()` et ajouter `this.` devant les anciens paramètres locaux
6. **Mettre à jour l'import** `@angular/core` → ajouter `inject`, retirer `Inject` si plus utilisé
