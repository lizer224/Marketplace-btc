# Marketplace BTC — mise en relation clients / prestataires

Site B2C pour mettre en relation des clients avec des prestataires de
services (artisans, coachs, etc.).

## Stack technique

- **Next.js** — le framework qui affiche les pages web et gère le serveur.
- **Prisma** — l'outil qui parle à la base de données à notre place, sans
  qu'on ait besoin d'écrire du SQL.
- **SQLite** — la base de données, ici un simple fichier (`dev.db`) pratique
  pour développer sans rien installer. On pourra la remplacer par une vraie
  base (PostgreSQL par exemple) plus tard sans changer le code.

## Modèles de données (`prisma/schema.prisma`)

- **User** — un utilisateur, avec un rôle : `CLIENT` ou `PRESTATAIRE`.
- **Service** — un service proposé par un prestataire (métier, description,
  tarif).
- **Booking** — une demande de mise en relation entre un client et un
  prestataire pour un service donné (avec un statut : en attente, acceptée,
  refusée, terminée, annulée).
- **Review** — l'avis laissé par un client après une prestation terminée.

## Démarrer le projet

1. Installer les dépendances :
   ```bash
   npm install
   ```
2. Créer votre fichier d'environnement local (contient l'adresse de la base
   de données, il n'est jamais envoyé sur GitHub) :
   ```bash
   cp .env.example .env
   ```
3. Créer la base de données à partir des modèles :
   ```bash
   npx prisma migrate dev
   ```
4. (Optionnel) Ajouter des données d'exemple pour voir quelque chose à
   l'écran :
   ```bash
   npx prisma db seed
   ```
5. Lancer le site :
   ```bash
   npm run dev
   ```
   Puis ouvrir [http://localhost:3000](http://localhost:3000).

## Explorer la base de données visuellement

Prisma fournit une interface graphique pour voir et modifier les données
sans écrire de code :

```bash
npx prisma studio
```

## Modifier les modèles de données

1. Modifier `prisma/schema.prisma`.
2. Lancer `npx prisma migrate dev --name description_du_changement` pour
   appliquer le changement à la base de données.
