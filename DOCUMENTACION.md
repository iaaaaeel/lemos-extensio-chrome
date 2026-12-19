# ColorFons: com funciona

Aquest document explica, pas a pas i sense donar res per sabut, què és aquesta extensió, com s'instal·la, com es fa servir i com funciona per dins. Està pensat per a persones que no han programat mai.

---

## 1. Què és aquest projecte

**ColorFons** és una extensió de Google Chrome molt senzilla. Quan la instal·les, apareix una icona petita a la barra del navegador. Si cliques aquesta icona mentre mires una pàgina web, el fons de la pàgina canvia a un color aleatori. Si després fas clic amb el botó dret del ratolí sobre la pàgina i tries **Restaurar fondo blanco**, el fons torna a ser blanc.

No serveix per a res pràctic, però és un bon exemple per entendre com es construeix una extensió de Chrome amb el format actual (Manifest V3).

---

## 2. Què és una extensió de Chrome

Una **extensió** és un petit afegit que s'instal·la dins de Chrome per donar-li una capacitat nova. Igual que al mòbil hi pots instal·lar aplicacions, a Chrome hi pots instal·lar extensions.

Una extensió és, simplement, **una carpeta amb uns quants fitxers**: codi JavaScript, imatges i un fitxer especial que es diu `manifest.json`, que fa de **carnet d'identitat**: diu com es diu l'extensió, quina icona té, quins permisos necessita i quins fitxers s'han d'executar.

Normalment les extensions s'instal·len des de la Chrome Web Store. La nostra no hi és publicada: l'instal·larem directament des de la carpeta, cosa que Chrome permet si actives el **mode de desenvolupador**.

---

## 3. Instal·lar l'extensió

1. Tingues la carpeta `cognom-extensio-chrome` a l'ordinador (la que conté `manifest.json`).
2. Obre Google Chrome.
3. Escriu a la barra d'adreces:

4. Activa el **Mode de desenvolupador** (interruptor a dalt a la dreta).
5. Prem **Carrega l'extensió desempaquetada**.
6. Tria la carpeta `cognom-extensio-chrome` i prem *Selecciona*.
7. Apareixerà una targeta nova amb el nom **ColorFons**.
8. Fixa la icona a la barra: prem la icona del trencaclosques (🧩), busca **ColorFons** i prem la xinxeta (📌).

---

## 4. Fer-la servir

1. Obre qualsevol pàgina web normal (per exemple, `https://example.com`).
2. Fes clic a la icona de **ColorFons** a la barra de Chrome.
3. El fons de la pàgina canvia a un color aleatori.
4. Per tornar-lo a blanc: fes clic dret sobre la pàgina i tria **Restaurar fondo blanco**.

---

## 5. Què hi ha dins la carpeta

---

## 6. Com funciona per dins

### 6.1 Què passa quan cliques la icona

1. Chrome avisa el **service worker** (`background.js`): «l'usuari ha clicat la icona en aquesta pestanya».
2. El service worker executa `chrome.scripting.executeScript` i hi injecta el fitxer `content.js`.
3. `content.js` s'executa dins la pàgina: genera un color hexadecimal aleatori i el posa a `document.body.style.backgroundColor`.
4. La pàgina canvia de color.

### 6.2 Què passa quan fas clic dret

1. Quan l'extensió es va instal·lar, `background.js` va crear una opció al menú contextual amb `chrome.contextMenus.create`.
2. Quan tries **Restaurar fondo blanco**, Chrome avisa el service worker.
3. El service worker injecta una petita funció que posa `document.body.style.backgroundColor = "white"`.
4. La pàgina torna a ser blanca.

### 6.3 Per què només demanem tres permisos

- **`activeTab`**: permet actuar només sobre la pestanya activa i només quan l'usuari clica la icona. No pot veure les altres pestanyes.
- **`scripting`**: permet injectar codi a la pàgina.
- **`contextMenus`**: permet afegir opcions al menú del botó dret.

No demanem `host_permissions` ni `tabs` perquè no els necessitem. Com menys permisos, més segura és l'extensió.

---

## 7. Limitacions

- No funciona a pàgines `chrome://`, a la Chrome Web Store ni en alguns visors de PDF, perquè Chrome les protegeix.
- El color no es guarda: en recarregar la pàgina torna al color original.
- Cada clic a la icona genera un color nou.

---

## 8. Crèdits i llicència

Projecte fet per a l'activitat AB05. Codi propi, sense biblioteques de tercers. Llicència MIT (vegeu `LICENSE`).