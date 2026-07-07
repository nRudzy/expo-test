# Guide mobile

Ce projet est une application Expo. Tu peux donc la tester sur un vrai telephone sans Android Studio et sans Mac, puis demander a Expo de fabriquer un fichier Android installable dans le cloud.

## 1. Tester sur ton telephone

1. Installe l'application Expo Go sur ton telephone.
2. Depuis ce dossier, lance :

```bash
npm install
npm run mobile
```

3. Scanne le QR code avec Expo Go.

Si ton telephone et ton ordinateur sont sur le meme Wi-Fi, `npm start` est souvent plus rapide. Si le QR code ne s'ouvre pas, `npm run mobile` force le mode tunnel, plus lent mais plus fiable.

## 2. Creer un vrai APK Android

Un APK est un fichier Android installable directement sur un telephone. Il ne demande pas Android Studio.

1. Cree ou connecte-toi a un compte Expo :

```bash
npx eas-cli@latest login
```

2. Lance la compilation Android dans le cloud :

```bash
npm run build:android:apk
```

3. A la fin, Expo donne un lien de telechargement. Ouvre ce lien sur ton telephone Android pour installer l'APK.

## 3. Publier en store

Pour Google Play, lance :

```bash
npm run build:android:store
```

Pour l'App Store, lance :

```bash
npm run build:ios:store
```

La compilation iOS peut se faire dans le cloud, donc pas besoin de Mac. En revanche, publier sur l'App Store demande un compte Apple Developer. Publier sur Google Play demande un compte Google Play Developer.

## 4. Base de donnees

L'application lit et ecrit dans une table Supabase `notes`. Si elle n'existe pas encore, utilise le fichier `supabase/schema.sql` dans l'editeur SQL de Supabase.


## Si Expo Go mouline

L'app doit etre sur le meme SDK que l'Expo Go installe sur ton telephone. Le projet est cale sur Expo SDK 54 pour rester compatible avec Expo Go 54.0.2.

Si le scan reste bloque :

1. Ferme completement Expo Go sur le telephone.
2. Relance le tunnel avec cache vide :

```bash
npm run mobile:clear
```

3. Scanne le nouveau QR code, pas un ancien.

Si Expo Go affiche une incompatibilite, compare la version SDK indiquee par Expo Go et la version du projet. Ici, le projet est volontairement en SDK 54.
