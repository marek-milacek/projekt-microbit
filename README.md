# 💧 Chytej kapky – hra pro micro:bit

Postavička dole na displeji chytá padající kapky. Jedna chycená kapka je bod, zmeškané tři a hra končí. Čím víc bodů, tím rychleji kapky padají, a později padají dvě najednou.

▶️ **Vyzkoušet online:** [marek-milacek.github.io/projekt-microbit](https://marek-milacek.github.io/projekt-microbit/)

👤 **Autor:** Marek Miláček

## Jak se hraje

- **Tlačítko A** posune postavičku doleva, **tlačítko B** doprava.
- Kapka dopadne do spodního řádku. Pokud tam stojíš, chytil jsi ji (+1 bod a vysoké pípnutí).
- Za zmeškanou kapku přijdeš o život (celkem máš 3) a ozve se hluboký tón.
- Hra začíná odpočtem 3‑2‑1 a krátkou fanfárou. Po prohře se ukáže lebka, zahraje smutná melodie a hra se sama spustí znovu.

## Co v projektu najdeš

- **Rostoucí obtížnost:** každých 6 bodů se kapky zrychlí (z 520 ms až na 220 ms mezi kroky) a po šesti bodech se objeví druhá kapka současně.
- **Férové náhodné kapky:** nová kapka se objeví nanejvýš o dva sloupce vedle předchozí, aby ji šlo vždy stihnout.
- **Čisté ovládání:** program reaguje jen na nově stisknuté tlačítko, takže držení tlačítka postavičku neposouvá donekonečna.
- **Zvuky a melodie:** odpočet, start, chycení kapky, minutí i konec hry mají vlastní tóny.
- Celé je napsané v **Pythonu v MakeCode**, vhodné jako ukázka cyklů, seznamů, funkcí a herní smyčky.

## Použití jako rozšíření

1. Otevři [makecode.microbit.org](https://makecode.microbit.org/) a klikni na **Nový projekt**.
2. V nabídce s ozubeným kolem zvol **Rozšíření**.
3. Vlož adresu `https://github.com/marek-milacek/projekt-microbit` a importuj ji.
