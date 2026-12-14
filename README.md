# 📸 [Mauriac Photographie / Studio] — Portfolio & Site Vitrine

> 🚧 **Statut du projet : En cours de développement (Frontend v0.1 — Backend à venir)**  
> Site web présentant le travail photographique de **Mauriac Photographie**, spécialisé en **photographie évènementielle, scolaire et professionnelle**.

---

## 🎯 Objectifs du projet

Ce dépôt contient l'application web du studio photo :
* **Phase 1 (En cours) :** Conception de l'interface utilisateur, d'une galerie photos et de la navigation sous **Angular 20**.
* **Phase 2 (À venir) :** Développement de l'API backend (gestion dynamique des galeries, biographie de l'artiste et envoi d'emails de contact ).

---

## ✨ Fonctionnalités

### ✅ Implémentées / En cours (Frontend)
* [x] Architecture modulaire Angular 20 (Standalone Components)
* [ ] Page d'accueil  
* [ ] Galeries photo
* [ ] Présentation du photographe
* [ ] Design responsive (Mobile / Tablette / Desktop)
* [ ] Accélérer le chargement des pages avec des images au format webp

### ⏳ Planifiées (Backend & Évolutions)
* [ ] API REST pour la gestion dynamique (galerie, biographie et contact)
* [ ] Formulaire de contact fonctionnel avec envoi d'emails
* [ ] Interface d'administration (ajout/suppression de clichés et ajout/modification biographie)

---

## 🛠️ Stack technique

* **Frontend :** Angular 20 (TypeScript, Standalone Components, Signals)
* **Styles :** CSS
* **Données actuelles :** Fichiers JSON
* **Backend (Prévu) :** Node JS
* **Outils :** Angular CLI

---

## 📁 Structure du projet Angular

```text
├── public/
│   └── 
├── src/
│   ├── app/
│   │   ├── components/            # Composants réutilisables
│   │   ├── interfaces/            # Services globaux, modèles (interfaces)
│   │   ├── pipes/                 # Pages / Fonctionnalités (Home, Gallery, About, Contact)
│   │   ├── app.config.ts          # Configuration principale de l'application
|   |   ├── app.css
|   |   ├── app.html    
│   │   └── app.routes.ts          # Définition des routes
│   ├── assets       	      
│   	    └── CSS                 # Styles globaux et variables CSS
│           ├── images              # Images statiques 
├── angular.json
├── package.json
└── README.md
```

---

## 🚀 Installation et lancement en local

### Prérequis
* ** A VENIR: Node.js** (v20.19+ ou v22.12+ recommandé pour Angular 20)
* **Angular CLI** (`npm install -g @angular/cli`)

### Étapes
1. **Cloner le dépôt :**
   ```bash
   git clone https://github.com
   cd filRougeAngular
   ```

2. **Installer les dépendances :**
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement :**
   ```bash
   ng serve
   ```
   Ouvrez votre navigateur sur **`http://localhost:4200/`**. L'application se recharge automatiquement à chaque modification des fichiers sources.

---

## 🧪 Commandes utiles

* `ng serve` : Démarre le serveur local de développement.
* `ng build` : Compile le projet pour la production (dans le dossier `dist/`).
* `ng test` : Exécute les tests unitaires.




