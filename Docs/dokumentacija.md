# Igrajmo se slovima - specifikacija projekta

## Naziv aplikacije

Igrajmo se slovima

## Cilj aplikacije

Cilj aplikacije je izraditi jednostavnu edukativnu web aplikaciju za djecu nižih razreda osnovne škole, posebno za djecu s ADHD-om i disleksijom.

Aplikacija pomaže u učenju i prepoznavanju velikih i malih slova kroz tri kratke igre. Zadaci su kratki, vizualno jasni i podržani povratnim porukama, zvučnim efektima i motivacijskim zvjezdicama.

## Tehnologije

- HTML
- CSS
- JavaScript
- Bez frameworka
- Bez backend sustava
- Bez baze podataka
- Bez Web Speech API-ja
- Aplikacija radi lokalno u pregledniku

## Ciljana skupina

- Djeca od 7 do 10 godina
- Djeca s ADHD-om
- Djeca s disleksijom
- Djeca koja lakše uče kroz kratke zadatke, velike elemente, jasne boje i brzu povratnu informaciju

## Struktura aplikacije

Aplikacija sadrži tri glavna ekrana:

1. Početni ekran s odabirom igre i razine
2. Ekran igre
3. Završni ekran

Na početnom ekranu korisnik odabire jednu od tri igre i jednu od tri razine. Nakon toga pokreće zadatak gumbom "Započni".

## Edukativne igre

### 1. Memory slova

Memory slova je postojeća memory aktivnost s parovima karata.

Korisnik otvara kartice i spaja veliko slovo s odgovarajućim malim slovom. Točan par ostaje otvoren, a netočan par se zatvara nakon kratke pauze.

Razine:

- Lagano: 3 para
- Srednje: 4 para
- Teško: 6 parova

### 2. Klikni slovo

Klikni slovo odgovara zadatku "Klikni traženo slovo".

Korisniku se prikaže cilj, na primjer "Klikni slovo: M". Ispod se prikazuju ponuđena velika slova. Korisnik mora kliknuti točno slovo.

Razine:

- Lagano: 3 ponuđena slova, 5 pitanja
- Srednje: 4 ponuđena slova, 6 pitanja
- Teško: 5 ponuđenih slova, 8 pitanja

### 3. Pronađi malo slovo

Pronađi malo slovo odgovara prepoznavanju istog slova u drugom obliku.

Korisniku se prikaže veliko slovo, na primjer "Pronađi malo slovo za: B". Ispod se prikazuju ponuđena mala slova. Korisnik mora kliknuti odgovarajuće malo slovo.

Razine:

- Lagano: 3 ponuđena mala slova, 5 pitanja
- Srednje: 4 ponuđena mala slova, 6 pitanja
- Teško: 5 ponuđenih malih slova, 8 pitanja

## Zahtjev za minimalno 3 edukativna zadatka

Aplikacija ispunjava zahtjev za minimalno tri edukativna zadatka:

- Memory slova je memory aktivnost s parovima karata.
- Klikni slovo je zadatak u kojem korisnik klikne traženo slovo.
- Pronađi malo slovo je zadatak prepoznavanja istog slova u drugom obliku.

## Povratna informacija

Aplikacija koristi kratke i jasne poruke:

- "Klikni i riješi zadatak."
- "Točno!"
- "Pokušaj ponovno"
- "Bravo!"

## Zvučni efekti

Aplikacija ne koristi Web Speech API i ne izgovara slova. Umjesto toga koristi lokalne WAV zvučne efekte:

- `audio/correct.wav`
- `audio/wrong.wav`
- `audio/win.wav`

Ako audio datoteke nedostaju ili ih preglednik blokira, aplikacija i dalje radi normalno.

## Motivacijski sustav

Zvjezdice predstavljaju motivacijski sustav. Na završnom ekranu korisnik vidi:

- završnu poruku
- tekst "Tvoj rezultat:"
- broj osvojenih zvjezdica
- gumb "Igraj ponovno"
- gumb "Odaberi drugu igru"

U igri Memory slova broj zvjezdica ovisi o broju pokušaja u odnosu na broj parova. U igrama Klikni slovo i Pronađi malo slovo broj zvjezdica ovisi o ukupnom broju pokušaja potrebnih za rješavanje svih zadataka.

Na taj način aplikacija ne nagrađuje samo završetak igre, nego i točnost, pažnju i manji broj pogrešnih pokušaja tijekom rješavanja.

Mogući rezultati:

- `★★★`
- `★★☆`
- `★☆☆`

## Pristupačnost

Aplikacija koristi:

- `aria-live="polite"` za povratne i završne poruke
- opisne `aria-label` oznake na karticama i odgovorima
- velike klikabilne gumbe
- jednostavne tekstove i jasnu vizualnu hijerarhiju

## Responzivnost

Aplikacija je prilagođena manjim ekranima. Gumbi i kartice ostaju dovoljno veliki za dodir, a raspored se prilagođava širini ekrana.

## Pokretanje

Aplikacija se pokreće lokalno otvaranjem datoteke `index.html` iz raspakirane mape projekta.

Aplikaciju ne treba pokretati direktno iz ZIP datoteke jer se CSS, JavaScript i audio datoteke možda neće pravilno učitati.

