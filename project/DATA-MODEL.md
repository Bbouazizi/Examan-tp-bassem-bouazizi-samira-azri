# Modèle de données

## SQLite (version 1)
Table tasks : id, title, subject, kind (devoir | examen), status (todo | done), created_at.

Évolution prévue (version 2) : ajout de la colonne `due_at` (date limite, INTEGER en millisecondes) via un bloc `version === 1` dans `src/db/migrations.ts` et `DATABASE_VERSION = 2`. Elle servira à trier les échéances et à programmer la notification de la veille.

## Firestore
Collection studyGroups : name, subject, ownerId, memberIds, createdAt (serverTimestamp).

- `name` : nom du groupe (ex. « Révision React Native »).
- `subject` : matière concernée.
- `ownerId` : `uid` Firebase Auth du créateur du groupe.
- `memberIds` : tableau des `uid` des membres (le créateur inclus).

## Règles de sécurité (brouillon)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /studyGroups/{groupId} {
      allow read: if request.auth != null && request.auth.uid in resource.data.memberIds;
      allow create: if request.auth != null
        && request.resource.data.ownerId == request.auth.uid
        && request.auth.uid in request.resource.data.memberIds;
      allow update, delete: if request.auth != null && resource.data.ownerId == request.auth.uid;
    }
  }
}
```
