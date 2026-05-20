# Interaktivni Memory

Interaktivni Memory je jednostavna edukativna web aplikacija za učenje slova kroz povezivanje velikog i malog slova.

Aplikacija je namijenjena djeci nižih razreda osnovne škole, posebno djeci kojoj pomažu kratki zadaci, veliki elementi, jasne boje i pregledan prikaz.

## Tehnologije

- HTML
- CSS
- JavaScript

Projekt ne koristi frameworke, backend, bazu podataka, build sustav ni vanjske biblioteke.

## Pokretanje

1. Otvori mapu projekta.
2. Dvaput klikni na `index.html`.
3. Aplikacija će se otvoriti lokalno u pregledniku.

Nije potrebno instalirati dodatne alate.

## Razine igre

- Lagano: 3 para
- Srednje: 4 para
- Teško: 6 parova

## Kako se igra

Igrač otvara dvije kartice. Jedna kartica prikazuje veliko slovo, a druga odgovarajuće malo slovo, na primjer `A` i `a`.

Točan par ostaje otvoren. Netočan par se zatvara nakon kratke pauze.

## Dodane funkcionalnosti

- kratki zvučni efekt za točan odgovor
- kratki zvučni efekt za netočan odgovor
- završni zvuk nakon uspješno završene igre
- prikaz zvjezdica na završnom ekranu
- jednostavan motivacijski sustav prema broju pokušaja

## Napomena o zvuku

Ova verzija aplikacije koristi lokalne kratke zvučne efekte za:

- točan odgovor
- netočan odgovor
- završetak igre

Audio datoteke spremljene su u mapu `audio`:

- `audio/correct.wav`
- `audio/wrong.wav`
- `audio/win.wav`

Aplikacija ne koristi Web Speech API ni automatski izgovor slova jer podrška za hrvatski glas u preglednicima može biti neujednačena. Umjesto toga koriste se lokalni WAV zvučni efekti kako bi se zadržao auditivni element aplikacije.

Ako audio datoteke nedostaju ili preglednik blokira reprodukciju, igra i dalje radi normalno.
