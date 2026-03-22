# portafolio

Portafolio con **React 19**, **TypeScript**, **Vite 6** y **Tailwind CSS v4**.

## Desarrollo

```bash
npm install
npm run dev
```

En Windows, si PowerShell bloquea `npm`, usa `.\dev.cmd`.

## Build local

```bash
npm run build
npm run preview
```

## GitHub Pages

1. Sube el repo a GitHub (`main`).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. El workflow `.github/workflows/deploy-pages.yml` publica en cada push a `main`.

La URL será `https://<usuario>.github.io/portafolio/` (ajusta `VITE_BASE` en el workflow si el repo tiene otro nombre).

Para probar localmente un build “como en Pages”:

```bash
set VITE_BASE=/portafolio/
npm run build
npm run preview
```

(PowerShell: `$env:VITE_BASE="/portafolio/"; npm run build`)

