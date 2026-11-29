# 📋 TaskFlow — Application de Gestion des Tâches (Angular)

**TaskFlow** est une application web moderne et réactive de gestion de tâches quotidiennes développée avec **Angular** (architecture Standalone) et **TypeScript**. Elle permet d'organiser ses priorités, de filtrer ses tâches selon leur avancement et de suivre des statistiques en temps réel.

> 🎓 Projet réalisé dans le cadre de l'atelier *Framework Côté Client (Angular)* — 2ème année Licence en Développement des Systèmes d'Information (DSI), **ISET de Jendouba**.

---

## ✨ Fonctionnalités principales

* **Tableau de bord statistique en temps réel :** Affichage dynamique du nombre total de tâches, des tâches en attente et des tâches terminées.
* **Création de tâches avec validation :** Formulaire réactif (`FormsModule` / `ngModel`) permettant de définir un titre (obligatoire), une date limite (obligatoire), un niveau de priorité (*Faible*, *Moyenne*, *Élevée*) et une description facultative.
* **Gestion de l'état :** Basculement instantané entre les statuts *En attente* et *Terminée* avec mise à jour visuelle de la carte.
* **Filtrage dynamique :** Affichage ciblé des tâches (*Toutes*, *En attente*, *Terminées*).
* **Suppression sécurisée :** Demande de confirmation avant la suppression définitive d'une tâche.

---

## 🏗️ Architecture du projet

L'application est découpée en composants **Standalone** indépendants communiquant via `@Input` et `@Output` :

```text
src/app/
├── models/
│   └── task.model.ts              # Interface TypeScript définissant le modèle Task
├── components/
│   ├── stats-bar/                 # Indicateurs statistiques (@Input)
│   ├── task-form/                 # Formulaire d'ajout et validation (@Output)
│   ├── task-filter/               # Barre de filtrage par état (@Input / @Output)
│   └── task-card/                 # Carte d'affichage d'une tâche (@Input / @Output + @switch)
├── app.ts                         # Composant racine (gestion de l'état global)
├── app.html
└── app.css
```

---

## 🛠️ Technologies utilisées

* **Framework :** Angular (Standalone Components, Control Flow `@if`, `@for`, `@switch`)
* **Langage :** TypeScript
* **Structure & Style :** HTML5, CSS3 (CSS Grid, Flexbox, design responsive)
* **Formulaires :** `FormsModule` (Two-Way Data Binding avec `[(ngModel)]`)

---

## 🚀 Installation et exécution en local

1. **Cloner le dépôt :**
   ```bash
   git clone https://github.com
   cd taskflow-angular
   ```

2. **Installer les dépendances :**
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement :**
   ```bash
   ng serve
   ```

4. Ouvrir le navigateur à l'adresse : **`http://localhost:4200/`**

---

## 👩‍💻 Auteure

**Mariem Ribai**  
Étudiante en 2ème année Développement des Systèmes d'Information (DSI) — ISET de Jendouba
