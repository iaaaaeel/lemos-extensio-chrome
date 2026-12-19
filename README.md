# ColorFons — Extensió de Chrome

Extensió senzilla feta amb Manifest V3 que canvia el color de fons de la pàgina activa quan cliques la icona de l'extensió, i el restaura a blanc des del menú contextual (botó dret).

## Què fa

- **Clic a la icona**: injecta un script a la pestanya activa que posa un color de fons aleatori a `document.body`.
- **Botó dret a la pàgina → «Restaurar fondo blanco»**: torna el fons de la pàgina a blanc.

## Instal·lació

1. Obre Google Chrome i ves a `chrome://extensions`.
2. Activa el **Mode de desenvolupador** (interruptor a dalt a la dreta).
3. Prem **Carrega l'extensió desempaquetada** (*Load unpacked*).
4. Selecciona la carpeta `cognom-extensio-chrome` (la que conté `manifest.json`).
5. Fixa la icona de l'extensió a la barra de Chrome (icona del trencaclosques → xinxeta).

## Ús

1. Obre qualsevol pàgina web normal (per exemple, `https://example.com`).
2. Fes clic a la icona de l'extensió: el fons de la pàgina canvia a un color aleatori.
3. Fes clic dret a la pàgina i tria **Restaurar fondo blanco**: el fons torna a blanc.

## Limitacions

- Només funciona en pàgines `http://` i `https://`. No funciona a `chrome://`, a la Chrome Web Store ni en alguns visors de PDF, perquè Chrome protegeix aquestes pàgines.
- Cada clic a la icona genera un color nou; no es guarda cap estat entre pàgines.
- En recarregar la pàgina, el fons torna al color original.

## Com està fet

- **`manifest.json`**: carnet d'identitat de l'extensió. Declara Manifest V3, els permisos mínims (`activeTab`, `scripting`, `contextMenus`), el service worker (`background.js`), l'acció de la icona i les tres icones.
- **`background.js`**: service worker. Crea el menú contextual quan s'instal·la l'extensió, escolta el clic a la icona (`chrome.action.onClicked`) i injecta `content.js` a la pestanya activa amb `chrome.scripting.executeScript`. També escolta el clic del menú contextual (`chrome.contextMenus.onClicked`) per restaurar el fons blanc.
- **`content.js`**: script que s'executa dins la pàgina. Genera un color hexadecimal aleatori i l'aplica a `document.body.style.backgroundColor`.
- **`icons/icon16.png`, `icon48.png`, `icon128.png`**: icones pròpies de l'extensió en format PNG.

## Crèdits i llicència

Projecte fet per a l'activitat AB05. Codi propi, sense biblioteques de tercers. Llicència MIT (vegeu `LICENSE`).