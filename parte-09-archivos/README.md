# Parte 9 · Archivos e imágenes

Biblioteca de archivos con carpetas, punto focal, un campo de imagen en los posts, lectura pública de archivos,
transformaciones por URL y presets.

## Qué hay

- `directus/`: el entorno (Directus 12.5.1 + Postgres + Mailpit) y `schema.yaml` con la colección `posts` y su campo `portada`.
- `fotos/`: las tres fotos de ejemplo (Unsplash, ver `fotos/README.txt`).

## Probarlo

```bash
cd directus
docker compose up -d
docker compose cp schema.yaml directus:/tmp/schema.yaml
docker compose exec directus node cli.js schema apply --yes /tmp/schema.yaml
```

En el panel (http://localhost:8056, `admin@example.com` / `directus`):

1. **Archivos**: crea la carpeta **Blog** y sube las fotos de `fotos/`.
2. **Punto focal**: abre `oficina.jpg` → editar imagen → herramienta de punto focal → arrastra el círculo a la laptop → Guardar.
3. **Portada**: en cada post, elige la portada desde la biblioteca.
4. **Ajustes → Reglas de Acceso → Público**: agrega `directus_files` con **Leer**. En el plan Core no se puede limitar a una
   carpeta: todos los archivos quedan públicos.

## Transformaciones por URL

```bash
A=localhost:8056/assets/<id-del-archivo>
curl -so foto.jpg -w '%{size_download}\n' $A                                        # 545472
curl -so foto.webp -w '%{size_download}\n' "$A?width=800&format=webp&quality=70"   # 30768
curl -so recorte.jpg "$A?width=500&height=800&fit=cover"                            # respeta el punto focal
```

## Presets

**Ajustes → Archivos y almacenamiento → Ajustes de transformación**: crea `tarjeta` (Portada/cover, 600 × 400, WebP) y en
**Transformaciones permitidas** elige "Limitar las transformaciones a los ajustes de abajo".

```bash
curl -so tarjeta.webp -w '%{size_download}\n' "$A?key=tarjeta"   # 26986
curl -s "$A?width=300" | jq -r '.errors[0].message'
# Invalid query. Only configured presets can be used in asset generation.
```
