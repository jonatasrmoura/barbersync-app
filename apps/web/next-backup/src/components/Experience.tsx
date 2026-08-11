import Image from "next/image";

export function Experience() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px]">
          {/* Foto Principal - Ocupa 2 colunas */}
          <div className="col-span-2 row-span-2 relative rounded-3xl overflow-hidden group">
            <Image
              src="https://images.pexels.com/photos/2040189/pexels-photo-2040189.jpeg"
              alt="Corte detalhado"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>

          {/* Fotos Menores - Ocupam 1 coluna no desktop */}
          <div className="relative rounded-3xl overflow-hidden">
            <Image
              src="https://images.pexels.com/photos/1319461/pexels-photo-1319461.jpeg"
              alt="Produtos de elite"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover"
            />
          </div>

          <div className="relative rounded-3xl overflow-hidden">
            <Image
              src="https://images.pexels.com/photos/4663136/pexels-photo-4663136.jpeg"
              alt="Barbeiro em ação"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover"
            />
          </div>

          <div className="col-span-2 relative rounded-3xl overflow-hidden">
            <Image
              src="https://images.pexels.com/photos/2061820/pexels-photo-2061820.jpeg"
              alt="Lounge BarberSync"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
