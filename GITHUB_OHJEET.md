# HUS Lääkärijärjestelmä - GitHub-ohjeet

## Vaihe 1: Luo GitHub-repository

1. Mene osoitteeseen: https://github.com/new
2. Anna repositorylle nimi: `hus-laakarijarjestelma`
3. Valitse "Public" tai "Private"
4. ÄLÄ lisää README, .gitignore tai license (me tehdään ne itse)
5. Klikkaa "Create repository"

## Vaihe 2: Alusta git ja pushaa koodi

Avaa terminaali ja aja seuraavat komennot:

```bash
# 1. Mene projektin kansioon
cd /mnt/okcomputer/output/app

# 2. Alusta git-repository
git init

# 3. Lisää kaikki tiedostot
git add .

# 4. Tee ensimmäinen commit
git commit -m "Initial commit: HUS Lääkärijärjestelmä"

# 5. Lisää GitHub remote (KORVAA käyttäjänimesi!)
git remote add origin https://github.com/KAYTTAJANIMESI/hus-laakarijarjestelma.git

# 6. Pushaa koodi GitHubiin
git branch -M main
git push -u origin main
```

## Vaihe 3: Tarkista GitHubissa

Mene osoitteeseen: `https://github.com/KAYTTAJANIMESI/hus-laakarijarjestelma`

Näet kaiken koodin siellä!

---

## Hyödyllisiä git-komentoja

### Päivitä koodi (kun teet muutoksia)
```bash
git add .
git commit -m "Kuvaus muutoksista"
git push
```

### Katso status
```bash
git status
```

### Katso commit-historia
```bash
git log --oneline
```

### Luo uusi branch
```bash
git checkout -b uusi-ominaisuus
```

---

## README.md -pohja

Luo tiedosto `README.md` projektin juureen:

```markdown
# HUS Lääkärijärjestelmä

.ruudun luoma HUS järjestelmä - Terveydenhuollon ammattilaisten työkalu.

## Ominaisuudet

- Lomakepohjien hallinta ja täyttö
- Potilasrekisteri
- Reseptien kirjoitus
- Laboratorio- ja kuvantamistilaukset
- Ajanvaraus
- Keskustelu ja muistiot
- Potilasportaali palautteineen
- Käyttöoikeuksien hallinta

## Teknologiat

- React + TypeScript
- Tailwind CSS
- shadcn/ui
- Vite

## Käyttö

```bash
npm install
npm run dev
```

## Kirjautuminen

JYL: `ruutu.koskela` / `Ruutu243`

## Lisenssi

Private - HUS käyttöön
```

---

## .gitignore -tiedosto

Luo tiedosto `.gitignore`:

```
node_modules/
dist/
.env
.env.local
.DS_Store
*.log
```

---

## GitHub Pages -julkaisu (ilmainen!)

Voit julkaista sivuston ilmaiseksi GitHub Pagesissa:

1. Mene repositoryn Settings → Pages
2. Source: Deploy from a branch
3. Branch: main / (root)
4. Save

Tai käytä GitHub Actionsia:

Luo tiedosto `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## Ongelmia?

### "fatal: not a git repository"
→ Aja `git init` ensin

### "fatal: Authentication failed"
→ Käytä GitHub-tokenia tai SSH-avainta

### "fatal: remote origin already exists"
→ Aja `git remote remove origin` ja yritä uudelleen

---

**Valmista! 🎉**
