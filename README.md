# Télécommande universelle

Prototype React Native de télécommande infrarouge pour téléviseurs et décodeurs. Il comporte un clavier numérique, un pavé de navigation et des écrans pour sélectionner le type d’appareil, choisir une marque et régler l’application. L’écran principal indique si le module infrarouge est absent.

## Démarrage local

Préparez [l’environnement React Native pour Android](https://reactnative.dev/docs/set-up-your-environment), avec Node.js 22.11 ou ultérieur. Puis :

```sh
npm ci
npm start
```

Dans un second terminal, ouvrez l’application avec `npm run android`. Pour tester un envoi réel, utilisez un appareil équipé d’un émetteur infrarouge compatible et un téléviseur ou un décodeur que vous êtes autorisé à piloter. Un émulateur permet d’examiner l’interface, mais ne valide ni l’émission ni la compatibilité matérielle. Le build natif n’a pas été exécuté pour cette mise à jour.
