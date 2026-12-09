import { Suspense } from 'react';
import { readItems } from '@directus/sdk';
import { directus } from '@/lib/directus';

export default function Blog() {
  return (
    <main className="blog">
      <h1>Blog</h1>
      <Suspense fallback={<p>Cargando…</p>}>
        <Posts />
      </Suspense>
    </main>
  );
}

// Sin token: la regla pública deja leer posts y archivos
async function Posts() {
  const posts = await directus.request(
    readItems('posts', {
      fields: ['id', 'titulo', 'contenido', 'portada'],
      sort: ['-id'],
    }),
  );
  return posts.map((p) => (
    <article key={p.id}>
      <img src={portada(p.portada)} alt="" width={600} height={400} />
      <h2>{p.titulo}</h2>
      <p>{p.contenido}</p>
    </article>
  ));
}

// La portada con el preset "tarjeta" (600x400, WebP)
const portada = (id) =>
  `${process.env.DIRECTUS_URL}/assets/${id}?key=tarjeta`;
