# Interaktivni Memory - specifikacija projekta

## Naziv aplikacije
Interaktivni Memory

## Cilj aplikacije
Izraditi jednostavnu edukativnu web aplikaciju za djecu nižih razreda osnovne škole, posebno za djecu s ADHD-om i disleksijom. Aplikacija pomaže u učenju slova kroz povezivanje vizualnog prikaza slova sa zvukom slova.

## Tehnologije
- HTML
- CSS
- JavaScript
- Bez backend sustava
- Bez baze podataka
- Aplikacija radi lokalno u pregledniku

## Ciljana skupina
- Djeca od 7 do 10 godina
- Djeca s ADHD-om
- Djeca s disleksijom
- Djeca koja lakše uče kroz slike, zvuk i kratke zadatke

## Glavne funkcionalnosti

### 1. Početni ekran
- Naziv aplikacije
- Kratka uputa
- Veliki gumb "Započni igru"

### 2. Odabir razine
- Lagano: 3 para
- Srednje: 4 para
- Teško: 6 parova

### 3. Memory igra
- Kartice su prikazane u mreži
- Postoje kartice sa slovima
- Postoje kartice sa zvukom
- Korisnik treba spojiti slovo s odgovarajućim zvukom
- Klik na zvučnu karticu reproducira glas slova
- Točan par ostaje otvoren
- Netočan par se zatvara nakon kratkog vremena
- Prikazuje se povratna informacija:
  - "Točno!"
  - "Pokušaj ponovno"

### 4. Završni ekran
- Pohvalna poruka
- Rezultat
- Gumb "Igraj ponovno"
- Gumb "Odaberi drugu razinu"

## Dizajn
- Jednostavno i pregledno sučelje
- Veliki gumbi
- Velika čitljiva slova
- Minimalno teksta
- Dovoljno razmaka
- Blage boje
- Kratke animacije
- Bez nepotrebnih vizualnih distrakcija

## Zvuk
- Koristiti Web Speech API za izgovor slova
- Ako Web Speech API nije podržan, prikazati poruku korisniku
- Kasnije je moguće dodati lokalne MP3 datoteke

## Podaci
- Slova se nalaze u JavaScript polju
- Razine težine određuju broj parova
- Nema baze podataka
- Nema backend sustava

## Navigacija
Početni ekran → Odabir razine → Igra → Završni ekran

## Dodatni zahtjevi
- Kod mora biti komentiran na hrvatskom jeziku
- Aplikacija mora biti jednostavna za pokretanje
- Projekt mora imati README.md
- Projekt mora biti spremljen na GitHub