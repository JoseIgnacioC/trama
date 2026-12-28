# Trama

Sistema de diseño de Filum, FinPlan y las apps que vengan. React 19, mobile
first, sin dependencia de Next ni de Tailwind (convive con ambos).

- **Elementales** (`elements/`): no usan ningún otro componente, salvo el
  indicador de carga del botón.
- **Compuestos** (`composites/`): se arman con elementales. Pendientes.
- Lo que lleva reglas del dominio (calorías, cobros) se queda en cada app.

## Usarlo en una app

Va como submódulo en `src/trama`: ahí lo cubren el alias `@/`, el volumen de
Docker y las herramientas de la app, sin configurar nada más.

```bash
git submodule add https://github.com/JoseIgnacioC/trama.git src/trama
```

En `globals.css`, después de Tailwind (y de los tokens propios, si hay):

```css
@import "../trama/trama.css";

:root {
  --tr-font-ui: var(--font-inter), sans-serif;
  --tr-font-figure: var(--font-grotesk), sans-serif;
  --tr-accent-hue: 253;
}
```

```tsx
import { Button, Figure, Thread } from "@/trama";
```

React y `radix-ui` los pone la app. **No ejecutar `npm install` dentro del
submódulo de una app**: duplicaría React. Para trabajar en Trama, usar su propio
clon.

### Despliegue

- **Vercel** solo clona submódulos **públicos por HTTPS**. Con este repositorio
  privado, el build de las apps falla.
- **GitHub Actions**: agregar `submodules: true` a cada `actions/checkout`.
- **Clon nuevo**: `git clone --recurse-submodules`, o
  `git submodule update --init` si ya está clonado.

### Actualizar la versión

```bash
git submodule update --remote src/trama
git add src/trama && git commit
```

Cada app queda fija en un commit: un cambio en Trama no la afecta hasta que se
actualiza.

## Lo que una app puede cambiar

| Grupo | Variables |
|---|---|
| Tipografía | `--tr-font-ui`, `--tr-font-figure`, `--tr-text-scale` |
| Color | `--tr-base-hue`, `--tr-base-chroma`, `--tr-accent-hue`, `--tr-accent-chroma`, `--tr-cool-hue`, `--tr-warm-hue` |
| Espaciado | `--tr-density` |

Todo lo demás es fijo o se deriva en `theme.css`. Los componentes no aceptan
`className` ni `style`: el espacio alrededor lo pone quien los usa.

Para cambiar el tema de una parte (el espacio Hogar de FinPlan), se definen las
variables en un elemento con `data-trama-scope`.

El modo oscuro responde a `data-theme="dark"` o a la clase `.dark` en `<html>`.

## Desarrollo

```bash
npm install
npm run dev        # catálogo
npm test
npm run typecheck
npm run build
```

El código va en inglés; la documentación, en español.
