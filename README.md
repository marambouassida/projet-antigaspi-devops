# Anti-Gaspi

Paniers anti-gaspi : les restaurants, boulangeries et pâtisseries vendent leurs invendus à prix réduit.

## Lancer le projet

1. MySQL : exécuter `backend/database.sql` (phpMyAdmin ou Workbench).
   Vérifier user / mot de passe dans `backend/config/db.js` (XAMPP : mot de passe vide `""`).
2. Backend (port 5000) :
   ```
   cd backend
   npm install
   npm run dev
   ```
   Test : http://localhost:5000/api/paniers
3. Frontend (port 5173) :
   ```
   cd frontend
   npm install
   npm run dev
   ```

## Structure

- `backend/` : Node.js / Express (MVC) + MySQL
- `frontend/` : React + Vite + Bootstrap
  Projet réalisé par Maram Bouassida , Hala Boukadida et Maryem Ben Saad (pipeline CI/CD Jenkins).

test auto pipeline
test demo pipeline pr
