# Igrajmo se slovima

Igrajmo se slovima je jednostavna edukativna web aplikacija za učenje velikih i malih slova kroz kratke igre.

Aplikacija je namijenjena djeci nižih razreda osnovne škole, posebno djeci kojoj pomažu jasni zadaci, veliki gumbi, mirne boje, kratke poruke i brza povratna informacija.

## Tehnologije

- HTML
- CSS
- JavaScript

Projekt ne koristi frameworke, backend, bazu podataka, build sustav ni vanjske biblioteke.

## Igre

1. Memory slova  
   Korisnik spaja veliko i malo slovo u memory igri.

2. Klikni slovo  
   Korisnik dobije traženo veliko slovo i treba ga pronaći među ponuđenim slovima.

3. Pronađi malo slovo  
   Korisnik dobije veliko slovo i treba pronaći odgovarajuće malo slovo.

## Razine

- Lagano
- Srednje
- Teško

Razine mijenjaju broj parova u memory igri, odnosno broj ponuđenih odgovora i broj zadataka u mini igrama.

## Zvučni efekti

Aplikacija koristi lokalne WAV zvučne efekte:

- `audio/correct.wav` za točan odgovor
- `audio/wrong.wav` za netočan odgovor
- `audio/win.wav` za završetak igre

Ako audio datoteke nedostaju ili preglednik blokira reprodukciju, aplikacija i dalje radi normalno.

## Napomena o govoru

Aplikacija ne koristi Web Speech API i ne koristi automatski izgovor slova. Podrška za hrvatski glas u preglednicima može biti neujednačena, pa se umjesto izgovora koriste lokalni zvučni efekti.

## Motivacijski sustav

Na završnom ekranu prikazuju se zvjezdice:

- `★★★`
- `★★☆`
- `★☆☆`

Zvjezdice ovise o uspješnosti i broju pokušaja.

## Pokretanje

1. Raspakiraj mapu projekta ako je projekt preuzet kao ZIP.
2. Otvori mapu projekta.
3. Dvaput klikni na `index.html`.
4. Aplikacija će se otvoriti lokalno u pregledniku.

Aplikaciju ne treba pokretati direktno iz ZIP datoteke jer se CSS, JavaScript i audio datoteke možda neće pravilno učitati.
