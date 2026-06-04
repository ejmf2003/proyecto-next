async function obtenerJuegos() {
  const res = await fetch('https://www.freetogame.com/api/games', {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error('Error al obtener los juegos');
  }
  return res.json();
}

export default async function Productos() {
  try {
    const juegos = await obtenerJuegos();
    const juegosDestacados = juegos.slice(0, 36);
    
    return (
      <div className='w-full'>
        
        <div className='flex flex-col bg-amber-300 p-4 m-2 rounded-3xl justify-center items-center gap-4'>
          <div>
            <h1 className='text-4xl font-bold mb-4'>Juegos Destacados</h1>
          </div>
          <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-6'>
            {juegosDestacados.map((juego) => (
              <div
                key={juego.id}
                className='flex flex-col justify-center items-center bg-white h-80 w-72 rounded-3xl p-4 shadow-md'
              >
                <img
                  src={juego.thumbnail}
                  alt={juego.title}
                  className='mb-4 h-32 w-full rounded-2xl object-cover'
                />
                <div className='text-xl font-semibold text-center'>{juego.title}</div>
                <p className='text-gray-500 mt-2'>Plataforma: {juego.platform}</p>
                <p className='text-gray-500 mt-2'>Estudio: {juego.developer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div className='bg-amber-300 rounded-3xl p-8 m-2 gap-4'>
        <div className='flex flex-col justify-center items-center gap-4'>
          <h1 className='text-4xl font-bold mb-4'>Juegos Destacados</h1>
          <p className='text-lg text-red-600'>No se pudieron cargar los juegos. Intenta de nuevo más tarde.</p>
        </div>
      </div>
    );
  }
}
