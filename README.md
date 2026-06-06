# Design System (React Native)

Design system personnel pour React Native, basé sur **[gluestack-ui](https://gluestack.io/)** (v3 CLI / composants copiés dans le repo) + **[NativeWind](https://www.nativewind.dev/)** (Tailwind CSS pour RN), sur **Expo**.

Le modèle « copy-paste » de gluestack place le code des composants directement dans le projet (`src/components/ui/`) : on **possède et customise** chaque composant et chaque token.

## Stack

- **Expo** (SDK 56) + **expo-router** (routing par fichiers, racine `src/app/`)
- **gluestack-ui** (`@gluestack-ui/core`) — composants dans `src/components/ui/`
- **NativeWind 4** + **Tailwind CSS 3** — styling par classes utilitaires
- **TypeScript**

## Démarrer

```bash
npm install
npx expo start          # puis 'w' pour le web, ou scanner le QR avec Expo Go
npx expo start --web    # ouvre directement le web
```

> Pré-requis natifs : iOS (Xcode) / Android (Android Studio) ne sont pas nécessaires pour le web ou Expo Go. Pour des builds natifs, installer les SDK correspondants.

## Structure

```
src/
  app/                      # écrans (expo-router)
    _layout.tsx             # monte <GluestackUIProvider> + <Stack>
    index.tsx               # vitrine du design system (showcase)
  components/ui/            # composants gluestack (Box, Button, Card, …)
    gluestack-ui-provider/
      config.ts             # ← TOKENS COULEUR (light/dark) : cœur du DS
  design-system/
    tokens.ts               # tokens typés (brand, spacing, radii, typo)
  global.css                # directives Tailwind + variables de police
tailwind.config.js          # mapping tokens → classes Tailwind (couleurs, etc.)
```

## Tokens de marque

- **Couleurs** : définies comme variables CSS dans
  `src/components/ui/gluestack-ui-provider/config.ts` (deux blocs `light` / `dark`).
  Brand actuel : **Rose / Corail** (`primary`). En mode `dark`, l'échelle `primary`
  est inversée (0 = plus foncé → 950 = plus clair), comme la convention gluestack.
  Pour rebrander : modifier les triplets RGB `--color-primary-*`.
- **Mapping Tailwind** : `tailwind.config.js` expose chaque rôle en classes
  (`bg-primary-500`, `text-typography-700`, …). Le `safelist` autorise les
  classes générées dynamiquement.
- **Tokens typés** : `src/design-system/tokens.ts` (rôles de couleur, palette
  brand en hex, `spacing`, `radii`, `fontSize`, `fontWeight`) pour un usage
  hors-Tailwind et comme documentation.

Rôles de couleur disponibles : `primary`, `secondary`, `tertiary`, `typography`,
`outline`, `background`, `error`, `success`, `warning`, `info` (échelles 0→950).

## Ajouter un composant gluestack

```bash
npx gluestack-ui@latest add <composant> --use-npm --path src/components/ui
# ex : npx gluestack-ui@latest add modal select checkbox
```

Le code du composant est copié dans `src/components/ui/<composant>/` et reste
entièrement modifiable.

## Vérifications

```bash
npx tsc --noEmit        # typecheck
npx expo export -p web  # bundle/prérendu web (vérifie que tout compile)
```

## Notes de configuration

- Alias `@/*` → `./src/*` (cohérent entre `tsconfig.json` et `babel.config.js`).
- Entrée NativeWind : `metro.config.js` → `input: './src/global.css'`.
- `import '@/global.css'` est déclaré côté types dans `nativewind-env.d.ts`.
