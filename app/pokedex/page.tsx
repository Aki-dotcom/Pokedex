import Link from 'next/link';
import { getPokemonPage } from '@/lib/pokeapi';
import PokemonCard from '@/components/pokemon-card';


type SearchParams = { page?: string };

function getOffset(searchParams?: SearchParams) {
  const page = Number(searchParams?.page ?? '1');
  return { page: Math.max(1, page), offset: (Math.max(1, page) - 1) * 20 };
}

export default async function Pokedex({ searchParams }: { searchParams?: SearchParams }) {
  const { page, offset } = getOffset(searchParams);
  const data = await getPokemonPage(20, offset);

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Pokédex</h1>


      <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data.results.map((p) => (
          <li key={p.name}>
            <PokemonCard name={p.name} />
          </li>
        ))}
      </ul>

      <nav className="flex justify-between pt-4">
        <Link
          href={`/pokedex?page=${Math.max(1, page - 1)}`}
          aria-disabled={page === 1}
          className="border px-3 py-1 rounded"
        >
          Anterior
        </Link>

        <span>Página {page}</span>

        <Link href={`/pokedex?page=${page + 1}`} className="border px-3 py-1 rounded">
          Siguiente
        </Link>
      </nav>
    </main>
  );
}

