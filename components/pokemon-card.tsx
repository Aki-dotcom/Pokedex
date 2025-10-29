import Link from 'next/link';

type Props = { name: string };

export default function PokemonCard({ name }: Props) {
  return (
    <Link
      href={`/pokedex/${name}`}
      className="block border rounded p-3 hover:shadow"
    >
      <div className="text-sm text-gray-500 capitalize">{name}</div>
      <img
        alt={name}
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${idFromName(
          name
        )}.png`}
        className="w-full h-32 object-contain"
      />
    </Link>
  );
}

function idFromName(name: string) {
  // muchas rutas vienen en orden; para la demo podrías mapear con otra llamada si querés exactitud.
  return 1; // <-- reemplazar con la id real
}


