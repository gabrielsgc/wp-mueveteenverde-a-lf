# wp-mueveteenverde-a-lf

Migración de [mueveteenverde.es](https://www.mueveteenverde.es/) (WordPress) a fragmentos de Liferay 7.4 / DXP 2024.

## Fragments incluidos

| Fragment | Descripción |
|---|---|
| `hero-destacados` | Grid 2 columnas con artículos destacados en portada |
| `grid-articulos` | Grid 3 columnas de artículos con imagen, categoría y extracto |
| `twitter-widget` | Timeline embebido de Twitter/X |
| `navigation-menu` | Cabecera con logo y menú de categorías (responsive) |
| `footer` | Pie de página con logo, enlaces legales y copyright |

## Estructura

```
src/
├── collection.json
├── hero-destacados/
│   ├── fragment.json
│   ├── index.html
│   └── main.css
├── grid-articulos/
│   ├── fragment.json
│   ├── index.html
│   ├── main.css
│   └── configuration.json
├── twitter-widget/
│   ├── fragment.json
│   ├── index.html
│   ├── main.css
│   └── configuration.json
├── navigation-menu/
│   ├── fragment.json
│   ├── index.html
│   ├── main.css
│   ├── main.js
│   └── configuration.json
└── footer/
    ├── fragment.json
    ├── index.html
    ├── main.css
    └── configuration.json
```

## Importar en Liferay

1. Comprime la carpeta `src/` en un `.zip`
2. En Liferay: **Site Builder → Fragments → Import**
3. Sube el `.zip`

O usa la CLI de Liferay:
```bash
blade gw deploy
```

## Tecnologías

- Liferay 7.4 / DXP 2024
- FreeMarker (plantillas HTML)
- CSS Grid (layout responsive)
