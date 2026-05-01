// ============================================================================
// PROJET 02 — CARTE DE PROFIL
// Concepts clés : Props avancées, interface TypeScript, props optionnelles (?),
//                 props booléennes, tableaux en props, image, .map() sur array
// ============================================================================


// ┌──────────────────────────────────────────────────────────────────────────┐
// │  TYPAGE TYPESCRIPT — ProfileProps                                        │
// │  On définit la "forme" complète d'un profil utilisateur.                 │
// │  Cette fois on utilise `interface` au lieu de `type` (les deux marchent).│
// └──────────────────────────────────────────────────────────────────────────┘

// `interface` = autre façon de typer un objet en TypeScript.
// Différence vs `type` :
//   - `interface` peut être "étendue" (héritage) avec `extends`
//   - `interface` peut être "fusionnée" (declaration merging)
//   - `type` est plus polyvalent (peut typer des unions, des primitives...)
// 👉 En pratique, pour les props de composants React, les deux fonctionnent.
//    Convention courante : `interface` pour les objets, `type` pour les unions.
interface ProfileProps {
  name: string;          // Nom complet (OBLIGATOIRE — pas de `?`)
  role: string;          // Métier / poste (OBLIGATOIRE)
  avatarUrl: string;     // URL de la photo de profil (OBLIGATOIRE)
  bio: string;           // Petite biographie (OBLIGATOIRE)
  skills: string[];      // Tableau de compétences. Le `[]` après `string`
                         // signifie "tableau de strings". Ex: ["React", "Node"]
  available: boolean;    // true = disponible, false = occupé. C'est un BOOLÉEN.
  location?: string;     // 👈 Le `?` rend la prop FACULTATIVE.
                         // Si non fournie, la valeur sera `undefined`.
}


// ┌──────────────────────────────────────────────────────────────────────────┐
// │  COMPOSANT 1 — StatusBadge (sous-composant)                              │
// │  Petit badge "Disponible" / "Occupé" affiché dans la carte de profil.    │
// │  Démontre comment décomposer un gros composant en plusieurs petits.      │
// └──────────────────────────────────────────────────────────────────────────┘

// Ce composant reçoit UNE SEULE prop : un booléen `available`.
// On définit son type DIRECTEMENT inline avec `{ available: boolean }`,
// sans créer une interface séparée (utile pour les très petits composants).
function StatusBadge({ available }: { available: boolean }) {
  return (
    // Conteneur du badge :
    //   inline-flex items-center gap-1.5  → flex inline pour que le badge ne prenne
    //                                       que la largeur de son contenu
    //   px-2.5 py-1                       → padding compact
    //   rounded-full                      → forme de pilule
    //   text-xs font-semibold             → petit texte gras
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold
                    bg-emerald-50 text-emerald-700">
      {/* Petit point coloré pour signaler visuellement l'état.
          La classe `animate-pulse` fait clignoter doucement le point quand "disponible". */}
      <span className={`w-2 h-2 rounded-full ${available ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
      {/*  ↑
          INTERPOLATION DE STRING avec backticks (template literal) :
          - On garde les classes fixes au début
          - On utilise un TERNAIRE `condition ? siVrai : siFaux` pour choisir la classe
          - Si `available` est true → pastille verte qui pulse
          - Si `available` est false → pastille grise statique
      */}

      {/* RENDU CONDITIONNEL avec ternaire : on affiche un texte différent
          selon la valeur de `available`. C'est la base de l'UI dynamique en React. */}
      {available ? 'Disponible' : 'Occupé'}
    </div>
  );
}


// ┌──────────────────────────────────────────────────────────────────────────┐
// │  COMPOSANT 2 — SkillChip (sous-composant)                                │
// │  Petite "puce" pour afficher une compétence (ex: "React", "Node.js").    │
// └──────────────────────────────────────────────────────────────────────────┘

// On extrait ce mini-composant pour DEUX raisons :
//   1) La carte de profil reste lisible (Single Responsibility Principle)
//   2) Si demain on veut changer le style des chips, on le fait à un seul endroit
function SkillChip({ label }: { label: string }) {
  return (
    // Style "tag" classique :
    //   bg-slate-100      → fond gris clair
    //   text-slate-700    → texte gris foncé
    //   text-xs           → 0.75rem (12px)
    //   font-medium       → poids 500
    //   px-2.5 py-1       → padding compact
    //   rounded-md        → coins arrondis (0.375rem)
    <span className="bg-slate-100 text-slate-700 text-xs font-medium px-2.5 py-1 rounded-md">
      {label}
    </span>
  );
}


// ┌──────────────────────────────────────────────────────────────────────────┐
// │  COMPOSANT 3 — ProfileCard (composant principal réutilisable)            │
// │  Reçoit TOUTES les infos du profil via les props et les affiche.        │
// └──────────────────────────────────────────────────────────────────────────┘

// Destructuration de TOUTES les props définies dans ProfileProps.
// L'ordre dans la destructuration N'A PAS D'IMPORTANCE — on peut les écrire
// dans n'importe quel ordre, contrairement aux paramètres positionnels.
function ProfileCard({ name, role, avatarUrl, bio, skills, available, location }: ProfileProps) {
  return (
    // Carte principale :
    //   bg-white                   → fond blanc
    //   rounded-3xl                → coins très arrondis (1.5rem) — style "moderne"
    //   border border-slate-200    → bordure grise discrète
    //   p-6                        → padding intérieur de 1.5rem
    //   flex flex-col gap-4        → layout vertical avec espace entre éléments
    //   shadow-sm hover:shadow-lg  → ombre qui s'accentue au survol
    //   transition-all duration-300 → animation douce sur 300ms
    <div className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col gap-4
                    shadow-sm hover:shadow-lg transition-all duration-300">

      {/* ─── BLOC 1 : Avatar + Nom + Rôle ─────────────────────────────── */}
      {/* flex items-center gap-4 → photo et texte côte à côte avec espacement */}
      <div className="flex items-center gap-4">

        {/* La balise <img> en JSX :
            - DOIT être auto-fermée : <img ... /> et NON <img ...></img>
            - L'attribut `alt` est OBLIGATOIRE pour l'accessibilité (lecteurs d'écran)
            - `src` reçoit la valeur de la prop `avatarUrl` via {accolades}
            Classes Tailwind :
              w-16 h-16        → 4rem × 4rem (64px × 64px)
              rounded-full     → cercle parfait (puisque l'image est carrée)
              object-cover     → l'image remplit la zone sans déformation
              border-2         → bordure de 2px
              border-emerald-100 → couleur de bordure verte pâle */}
        <img
          src={avatarUrl}
          alt={`Photo de ${name}`}
          className="w-16 h-16 rounded-full object-cover border-2 border-emerald-100"
        />

        {/* Bloc texte à droite de l'avatar */}
        <div className="flex flex-col">
          {/* Nom — affiché via la prop `name` */}
          <h3 className="font-bold text-slate-900 text-lg leading-tight">{name}</h3>

          {/* Rôle/métier — affiché via la prop `role` */}
          <p className="text-slate-500 text-sm">{role}</p>

          {/* RENDU CONDITIONNEL avec `&&` (court-circuit logique) :
              - Si `location` existe (truthy) → on affiche le <p>
              - Si `location` est `undefined` (prop non passée) → on n'affiche rien
              C'est LE pattern le plus utilisé pour afficher quelque chose
              de manière optionnelle en React.
              ⚠️ Attention : avec un nombre, `0 && <span/>` afficherait "0" !
                 Avec un string, '' && <span/> n'affiche rien (OK).
                 Avec undefined ou null → n'affiche rien (OK). */}
          {location && (
            <p className="text-slate-400 text-xs mt-1">📍 {location}</p>
          )}
        </div>
      </div>

      {/* ─── BLOC 2 : Statut de disponibilité ─────────────────────────── */}
      {/* On UTILISE le sous-composant StatusBadge en lui passant la prop `available`.
          Quand on passe une prop booléenne, on peut l'écrire de 2 façons :
            available={available}     → version explicite (recommandée pour les booléens venant d'une variable)
            available                  → raccourci équivalent à `available={true}` (à utiliser uniquement pour des valeurs littérales) */}
      <StatusBadge available={available} />

      {/* ─── BLOC 3 : Bio ─────────────────────────────────────────────── */}
      {/* leading-relaxed = line-height 1.625 → texte plus aéré, plus lisible */}
      <p className="text-slate-600 text-sm leading-relaxed">{bio}</p>

      {/* ─── BLOC 4 : Liste des compétences ───────────────────────────── */}
      {/* flex flex-wrap → les chips s'enroulent automatiquement à la ligne suivante
                          si elles dépassent la largeur du conteneur.
          gap-2          → 0.5rem entre chaque chip */}
      <div className="flex flex-wrap gap-2">
        {/*
          🔑 ITÉRER SUR UN TABLEAU EN JSX avec `.map()`
          ─────────────────────────────────────────────
          On transforme le tableau `skills` (ex: ["React", "Node.js"]) en
          un tableau de composants <SkillChip />. React sait afficher un
          tableau d'éléments JSX directement.

          ⚠️ La prop `key` est OBLIGATOIRE quand on utilise .map() :
             - C'est React qui en a besoin pour identifier chaque élément
               de manière unique lors des re-rendus.
             - Idéalement, `key` doit être un identifiant STABLE et UNIQUE
               (ex: un ID en base de données).
             - Ici on utilise le `skill` lui-même car les compétences sont uniques.
             - 🚫 ÉVITE d'utiliser l'INDEX du tableau comme key si la liste
               peut être réordonnée, filtrée ou modifiée → ça crée des bugs.
        */}
        {skills.map((skill) => (
          <SkillChip key={skill} label={skill} />
        ))}
      </div>
    </div>
  );
}


// ┌──────────────────────────────────────────────────────────────────────────┐
// │  COMPOSANT 4 — Header                                                    │
// │  Identique au projet 01 (réutilisé pour la cohérence visuelle).          │
// └──────────────────────────────────────────────────────────────────────────┘

function Header() {
  return (
    <header className="bg-slate-900 text-white px-8 py-6 flex items-center justify-between">
      <span className="text-xl font-bold tracking-tight">React TS</span>
      {/* Seul changement : "Projet 02" au lieu de "Projet 01" */}
      <span className="text-slate-400 text-sm">Projet 02</span>
    </header>
  );
}


// ┌──────────────────────────────────────────────────────────────────────────┐
// │  COMPOSANT 5 — Hero                                                      │
// │  Section d'introduction au projet.                                       │
// └──────────────────────────────────────────────────────────────────────────┘

function Hero() {
  return (
    // py-16 → padding vertical de 4rem (espace au-dessus et en dessous)
    <section className="flex flex-col items-center gap-4 px-4 text-center py-16">

      {/* Badge décoratif (même style que Projet 01) */}
      <div className="inline-block bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest">
        Projet 02 — Props
      </div>

      {/* Titre principal */}
      <h1 className="text-4xl font-black text-slate-900 leading-tight max-w-2xl">
        Cartes de profil avec{' '}
        <span className="text-emerald-500">props typées</span>
      </h1>

      {/* Sous-titre explicatif */}
      <p className="text-slate-500 text-base max-w-md">
        Un même composant, plusieurs profils différents grâce aux props TypeScript.
      </p>
    </section>
  );
}


// ┌──────────────────────────────────────────────────────────────────────────┐
// │  COMPOSANT 6 — ProfilesGrid                                              │
// │  Grille qui affiche plusieurs cartes de profil avec des données          │
// │  différentes. Démontre la PUISSANCE de la réutilisation.                 │
// └──────────────────────────────────────────────────────────────────────────┘

function ProfilesGrid() {
  return (
    <section className="max-w-6xl mx-auto px-6 pb-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

      {/* Profil 1 — Toutes les props sont fournies (y compris `location`) */}
      <ProfileCard
        name="Harry MacCode"
        role="Senior Full-Stack Developer"
        avatarUrl="https://i.pravatar.cc/150?img=12"
        bio="Développeur Symfony, React et React Native passionné par la pédagogie et la transmission."
        skills={['React', 'TypeScript', 'Node.js', 'Symfony']}
        available={true}
        location="Saint-Denis, France"
      />
      {/*  ↑
          Notes sur les props passées :
          - Les strings sont entre guillemets : name="..."
          - Les autres types (boolean, array) DOIVENT être entre {accolades}
          - skills={['React', ...]}    → on passe un VRAI tableau JS
          - available={true}            → on passe un VRAI booléen
          - 🚫 ATTENTION : `available="true"` (avec guillemets) → c'est un STRING !
                  TypeScript te crierait dessus à la compilation.
      */}

      {/* Profil 2 — Notez que `location` n'est PAS passée
          → ProfileCard recevra `location: undefined` et le bloc location ne s'affichera pas
          (grâce au rendu conditionnel `{location && ...}`).
          C'est ça qu'on appelle une PROP OPTIONNELLE. */}
      <ProfileCard
        name="Sophie Martin"
        role="UX/UI Designer"
        avatarUrl="https://i.pravatar.cc/150?img=47"
        bio="Designer produit avec 8 ans d'expérience sur des apps mobiles à fort trafic."
        skills={['Figma', 'Design System', 'Prototyping']}
        available={false}
      />

      {/* Profil 3 — Disponible avec une longue liste de compétences */}
      <ProfileCard
        name="Lucas Dubois"
        role="DevOps Engineer"
        avatarUrl="https://i.pravatar.cc/150?img=33"
        bio="Spécialiste Docker, Kubernetes et AWS. Aime automatiser tout ce qui peut l'être."
        skills={['Docker', 'Kubernetes', 'AWS', 'Terraform', 'CI/CD']}
        available={true}
        location="Paris, France"
      />
    </section>
  );
}


// ┌──────────────────────────────────────────────────────────────────────────┐
// │  COMPOSANT 7 — App (composant racine)                                    │
// └──────────────────────────────────────────────────────────────────────────┘

function App() {
  return (
    // Wrapper global identique au Projet 01
    <div className="min-h-screen bg-slate-50">
      <Header />
      <Hero />
      <ProfilesGrid />
    </div>
  );
}


// ┌──────────────────────────────────────────────────────────────────────────┐
// │  EXPORT par défaut du composant racine                                   │
// └──────────────────────────────────────────────────────────────────────────┘

export default App;


// ============================================================================
// 🎯 CE QUE TU DOIS RETENIR DU PROJET 02
// ============================================================================
//
// 1. PROPS = ARGUMENTS DE FONCTION
//    Les props ne sont rien d'autre que les arguments passés à ta fonction-composant.
//    On les destructure dans la signature pour un code plus lisible.
//
// 2. INTERFACE vs TYPE
//    Les deux fonctionnent pour typer des props. Convention :
//      - `interface` pour les objets (extensible avec extends)
//      - `type` pour les unions, primitives, alias complexes
//
// 3. PROPS OPTIONNELLES avec `?`
//    `location?: string` → la prop peut être omise. Sa valeur sera `undefined`.
//    À combiner avec un rendu conditionnel `{location && (...)}`.
//
// 4. TYPES DE PROPS COURANTS
//      - string                  → "Hello"
//      - number                  → 42
//      - boolean                 → true / false
//      - string[] / number[]     → tableaux
//      - { foo: string }         → objet
//      - () => void              → fonction (vu au projet 03)
//
// 5. ITÉRATION AVEC .map() ET LA PROP `key`
//    Pour afficher une liste, on transforme un tableau JS en tableau de JSX.
//    La prop `key` est OBLIGATOIRE pour aider React à identifier les éléments.
//
// 6. RENDU CONDITIONNEL
//    Trois techniques de base :
//      - `condition && <JSX/>`        → affiche si truthy
//      - `condition ? <A/> : <B/>`    → ternaire (A ou B)
//      - early return (vu plus tard)
//
// 7. COMPOSITION DE COMPOSANTS
//    ProfileCard utilise StatusBadge et SkillChip → on construit du complexe
//    à partir de petits blocs simples. C'est la PHILOSOPHIE de React.
//
// ============================================================================