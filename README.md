# Portfolio - Tomasz Gajda

Portfolio professionnel développé avec React, TypeScript et Tailwind CSS, basé sur le design Figma.

## 🚀 Technologies utilisées

- **React 18** avec TypeScript
- **Vite** pour le build et le développement
- **Tailwind CSS** pour le styling
- **Fonts Google** (Montserrat, Raleway, Open Sans, Nunito, Varela, Roboto)

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build de production
npm run preview
```

## 🏗️ Structure du projet

```
src/
├── components/          # Composants React réutilisables
│   ├── Navbar.tsx      # Barre de navigation
│   ├── Hero.tsx        # Section hero
│   ├── ITBerries.tsx   # Section ITBerries
│   ├── About.tsx       # Section About avec Services et Skills
│   ├── Portfolio.tsx   # Section Portfolio avec filtres
│   ├── Contact.tsx     # Section Contact avec formulaire
│   ├── Footer.tsx      # Footer
│   ├── SectionHeader.tsx
│   ├── Button.tsx
│   ├── ServiceCard.tsx
│   ├── Skills.tsx
│   └── ProjectCard.tsx
├── types/              # Types TypeScript
│   └── index.ts
├── App.tsx            # Composant principal
├── main.tsx           # Point d'entrée
└── index.css          # Styles globaux avec Tailwind
```

## 🎨 Design System

Les couleurs et styles sont configurés dans `tailwind.config.js` selon le design Figma :

- **Couleurs principales** : Noir (#0b0b0b, #1a1a1a, #1d1d1d)
- **Gris** : #d7d7d7, #c4c4c4, #909090, #8b8b8b, #7c7c7c
- **Typographies** : Montserrat, Raleway, Open Sans, Nunito, Varela, Roboto

## 📝 Notes

- Les images sont des placeholders - remplacez-les par vos propres assets
- Les icônes de réseaux sociaux sont des placeholders - ajoutez vos propres icônes SVG
- Le formulaire de contact nécessite une intégration backend pour fonctionner
- Les projets du portfolio sont des exemples - remplacez-les par vos vrais projets

## 🔧 Personnalisation

Pour personnaliser le portfolio :

1. **Images** : Remplacez les placeholders dans les composants par vos propres images
2. **Contenu** : Modifiez les textes dans chaque composant
3. **Couleurs** : Ajustez les couleurs dans `tailwind.config.js`
4. **Projets** : Modifiez le tableau `projects` dans `Portfolio.tsx`
5. **Skills** : Modifiez le tableau `skills` dans `Skills.tsx`

## 📄 Licence

Tous droits réservés - Tomasz Gajda

