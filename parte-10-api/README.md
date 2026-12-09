# Parte 10 · Consumir la API: REST, GraphQL y un blog con Next.js

Leer los posts sin iniciar sesión: por REST, por GraphQL y desde una página de Next.js con las portadas del preset `tarjeta`.

## Qué hay

- `directus/`: el entorno (Directus 12.5.1 + Postgres + Mailpit) y `schema.yaml` (posts con `portada`).
- `frontend/`: la web de Next.js 16 de la parte 8 más la página `app/blog/page.js` (puerto 4321).

Parte del estado de la parte 9: posts con portada y el preset `tarjeta`. Además, en **Ajustes → Reglas de Acceso → Público**,
agrega `posts` con **Leer** (los archivos ya tienen lectura pública desde la parte 9).

## REST y GraphQL (sin token)

```bash
API=localhost:8056/items/posts
curl -s "$API?fields=id,titulo&sort=-id&limit=2" | jq -c '.data[]'
curl -gs "$API?fields=titulo&filter[titulo][_icontains]=blog" | jq -c '.data[]'
curl -s "$API/2?fields=titulo,portada.width" | jq -c .data          # la relación en la misma respuesta
curl -s localhost:8056/graphql -H 'Content-Type: application/json' \
  -d '{"query":"{ posts { titulo portada { title } } }"}' | jq -c '.data.posts[]'
```

`-g` evita que `curl` interprete los corchetes del filtro.

## El blog

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev        # http://localhost:4321/blog
```

`app/blog/page.js` usa el cliente de `lib/directus.js` (solo `rest()`), pide los posts con `readItems` (campos y orden) y muestra
cada portada como `/assets/<id>?key=tarjeta` (600 × 400 en WebP).
