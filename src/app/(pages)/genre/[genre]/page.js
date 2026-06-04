async function getCategory(genre) {
  const res = await fetch(`https://www.freetogame.com/api/games?category=${genre}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;
  return res.json();
}

export default async function GenrePage({ params }) {
  const { genre } = params;
  const juegos = await getCategory(genre);

  if (!juegos || juegos.length === 0) {
    return (
      <div className='bg-amber-300 rounded-3xl p-8 m-2'>
        <h1 className='text-4xl font-bold mb-4'>Categoría no encontrada</h1>
        <p className='text-lg'>No se encontraron juegos para la categoría seleccionada.</p>
      </div>
    );
  }

  
}
