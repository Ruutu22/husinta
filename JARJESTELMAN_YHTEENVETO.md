# HUS Lääkärijärjestelmä - Toteutuksen Yhteenveto

## Kirjautumistiedot

### JYL (Johtava Ylilääkäri) - Täydet oikeudet
- **Käyttäjätunnus:** `ruutu.koskela`
- **Salasana:** `Ruutu243`
- **Oikeudet:** Pääsy KAIKKIIN toimintoihin

### Lääkäri - Rajoitetut oikeudet
- **Käyttäjätunnus:** `laakarit.ek`
- **Salasana:** `Laakar1`
- **Oikeudet:** Perustoiminnot, ei ylläpitotoimintoja

### Muokkaussalasana
- **Salasana:** `Muokkaalaakarit`
- **Käyttö:** PDF-tulostus, arkaluonteisten tietojen käsittely

---

## Toteutetut Sivut (20 kpl)

### 1. Päätoiminnot
| Sivu | Kuvaus | JYL | Lääkäri |
|------|--------|-----|---------|
| Tallennetut | Lomakkeiden hallinta | ✅ | ✅ |
| Uusi arviointi | Lomakkeiden täyttö | ✅ | ✅ |
| Arkistoidut | Arkistoitujen lomakkeiden haku | ✅ | ✅ |

### 2. Ylläpito (vain JYL)
| Sivu | Kuvaus |
|------|--------|
| Lomakepohjat | Pohjien hallinta |
| Muokkaa pohjia | Pohjien muokkaus reaaliaikaisella esikatselulla |
| Käyttäjähallinta | Käyttäjien ja oikeuksien hallinta |

### 3. Kliiniset toiminnot
| Sivu | Kuvaus | JYL | Lääkäri |
|------|--------|-----|---------|
| Reseptit | Reseptien kirjoitus ja hallinta | ✅ | ✅ |
| Potilasrekisteri | Potilaiden tiedot ja historia | ✅ | ✅ |
| Diagnoosit | Diagnosointi ja kategoriat | ✅ | ✅ |
| Laboratorio | Labratilausten hallinta | ✅ | ✅ |
| Kuvantaminen | Kuvantamistutkimukset (röntgen, CT, MRI, ultra) | ✅ | ✅ |
| Lähetteet | Erikoislääkärille lähettäminen | ✅ | ✅ |
| Ajanvaraus | Kalenteri ja ajanvaraus | ✅ | ✅ |
| Ryhmät | Käyttäjäryhmien hallinta | ✅ | ✅ |

### 4. Tuki- ja viestintätoiminnot
| Sivu | Kuvaus | JYL | Lääkäri |
|------|--------|-----|---------|
| Ohjeistukset | Ohjeet ja ilmoitukset | ✅ | ✅ |
| Raportit | Raporttien luonti | ✅ | ✅ |
| Vuorot & Saatavuus | Vuorojen hallinta ja työaikalaskuri | ✅ | ✅ |
| Keskustelu | Chat-toiminto | ✅ | ✅ |
| Muistiot | Jaetut muistiinpanot | ✅ | ✅ |

### 5. JYL-toiminnot (vain JYL)
| Sivu | Kuvaus |
|------|--------|
| Asetukset | Järjestelmän asetukset ja lataus |
| Toimintaloki | Käyttäjien toimien seuranta |

---

## Toteutetut Ominaisuudet

### PDF ja Tulostus
- ✅ HUS-logo kaikissa PDF-tulosteissa
- ✅ HUS-värimaailma (sininen #0066b3, turkoosi #00a8b3)
- ✅ Virallinen ulkoasu
- ✅ Sivunvaihdot
- ✅ Allekirjoitus- ja päivämääräkentät

### Hyväksyntäjärjestelmä
- ✅ Hyväksy / Hylkää -nappulat
- ✅ Hyväksyntäleima (pyöreä, vihreä/punainen)
- ✅ Hyväksyjän nimi ja päivämäärä
- ✅ Leima näkyy VAIN PDF-tulosteessa
- ✅ Valinta ei näy tulosteessa

### Reaaliaikainen Esikatselu
- ✅ Esikatselu-nappula lomakkeen yhteydessä
- ✅ Reaaliaikainen päivitys
- ✅ PDF-muotoinen esikatselu
- ✅ HUS-logo esikatselussa

### Potilasrekisteri
- ✅ Nimi, syntymäaika, ikä
- ✅ Ammatti, status
- ✅ Hoidot, tutkimukset, labra-arvot
- ✅ Sairaudet ja diagnoosit
- ✅ Potilaan valinta lomakkeelle
- ✅ Automaattinen täyttö

### Diagnoosit
- ✅ Valmiit diagnoosikategoriat ICD-10-koodeilla
- ✅ Omat diagnoosit
- ✅ Kategorioiden hallinta
- ✅ Potilaskohtaiset diagnoosit

### Laboratorio
- ✅ 15+ valmista testipakettia
- ✅ Yli 50 yksittäistä testiä
- ✅ Tilauksen luonti
- ✅ Tulosten kirjaus
- ✅ Status-seuranta

### Kuvantaminen
- ✅ Röntgen
- ✅ CT-tutkimukset
- ✅ MRI-tutkimukset
- ✅ Ultraääni
- ✅ Muut kuvantamistutkimukset
- ✅ Kehonosan valinta
- ✅ Kiireellisyysasteet

### Lähetteet
- ✅ 15 erikoisalaa
- ✅ Kiireellisyysasteet
- ✅ Status-seuranta
- ✅ Lähettävän lääkärin tiedot

### Ajanvaraus
- ✅ Viikkonäkymä
- ✅ Päivän ajat
- ✅ Omat ajat
- ✅ Potilaan ajat
- ✅ Status-seuranta

### Ryhmät
- ✅ Ryhmien luonti
- ✅ Värilliset symbolit
- ✅ Jäsenten hallinta
- ✅ Kuvaukset

### Chat
- ✅ Reaaliaikainen keskustelu
- ✅ Käyttäjien lista
- ✅ Viestihistoria
- ✅ Aikaleimat

### Muistiot
- ✅ Jaetut muistiinpanot
- ✅ Luokittelu
- ✅ Haku
- ✅ Järjestäminen

### Vuorot
- ✅ Vuoron aloitus/lopetus
- ✅ Työaikalaskuri
- ✅ Tuntien seuranta
- ✅ Vuorossa olevien näyttö
- ✅ Custom status (saatavilla, tauolla, kiireinen, poissa)

### Asetukset (JYL vain)
- ✅ Sivujen näkyvyys rooleittain
- ✅ Lomakepohjien käyttöoikeudet
- ✅ Ulkoasun muokkaus
- ✅ Toimintojen käyttöönotto/poisto
- ✅ **Koko verkkosivuston lataus** (JYL vain)

### Lokit
- ✅ Käyttäjien toimien kirjaus
- ✅ Aikaleimat
- ✅ Käyttäjäkohtainen haku
- ✅ Toimintotyypit

### Tietoturva
- ✅ Tietojen salaus
- ✅ Salasanalla suojatut PDF:t
- ✅ Syy vaaditaan PDF-tallennukseen
- ✅ Tilin voimassaoloajan näyttö
- ✅ JYL = ei vanhene

---

## Valmiit Lomakepohjat

1. **Poliisin työterveystarkastus**
   - Työkyvyn arviointi
   - Psykologin lausunto
   - Lääkärinlausunto

2. **Psykologin arviointi**
   - Psyykkinen status
   - Kognitiiviset toiminnot
   - Suositus

3. **Lääkärinlausunto**
   - Yleistila
   - Tutkimustulokset
   - Johtopäätökset

4. **Vuorotulokortti**
   - Saapumisaika
   - Tehtävät
   - Poistumisaika

5. **Raporttipohja**
   - Yhteenveto
   - Toimenpiteet
   - Jatkotoimet

---

## Tiedostot ja Dokumentit

| Tiedosto | Kuvaus |
|----------|--------|
| `100+_ominaisuus_ehdotuksia.md` | 155 uuden ominaisuuden ehdotus |
| `30_vaiheen_todo_lista.md` | 30 vaiheen kehityssuunnitelma |
| `JARJESTELMAN_YHTEENVETO.md` | Tämä tiedosto |

---

## Tekninen Tieto

- **Framework:** React + TypeScript + Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Tallennus:** LocalStorage
- **PDF:** Browser print-to-PDF
- **Versio:** 2.0

---

## JYL:n Oikeudet - Tarkistuslista

JYL (ruutu.koskela) pääsee käsiksi kaikkeen:

- ✅ Kaikki 20 sivua
- ✅ Kaikki lomakepohjat
- ✅ Kaikki potilastiedot
- ✅ Kaikki asetukset
- ✅ Käyttäjähallinta
- ✅ Toimintalokit
- ✅ Verkkosivuston lataus
- ✅ Massatoiminnot
- ✅ Hyväksyntäoikeudet
- ✅ Arkaluonteiset tiedot

---

*.ruudun luoma HUS järjestelmä*
*Versio 2.0 - 14.2.2026*
