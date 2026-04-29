import Image from "next/image";

export function AboutUs() {
  return (
    <section id="sobre-nós" className="py-24 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Lado Esquerdo: Imagem com Detalhe de Design */}
          <div className="relative group">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-brand-primary opacity-50" />
            <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-[40px] overflow-hidden border border-zinc-800">
              <Image
                src="https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg"
                alt="Ambiente de engenharia BarberSync"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 p-8 bg-zinc-900 border border-zinc-800 rounded-3xl hidden md:block">
              <p className="text-3xl font-black text-white">10+</p>
              <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">
                Anos de Precisão
              </p>
            </div>
          </div>

          {/* Lado Direito: Texto */}
          <div className="flex flex-col">
            <span className="text-brand-primary font-black tracking-[0.3em] text-xs mb-4 uppercase">
              Nossa Essência
            </span>
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              A Revolução na <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600">
                Experiência Masculina.
              </span>
            </h2>

            <div className="space-y-6 text-zinc-400 leading-relaxed text-lg">
              <p>
                O <span className="text-white font-bold">BarberSync</span> não
                nasceu apenas para cortar cabelos. Surgimos da necessidade de
                sincronizar a técnica artesanal da barbearia clássica com a
                eficiência da engenharia moderna.
              </p>
              <p>
                Cada detalhe da nossa rede é projetado pela{" "}
                <span className="text-white font-bold">Vertex Software</span>{" "}
                para garantir que você não perca tempo e receba um atendimento
                de elite. Acreditamos que o tempo é o bem mais precioso de um
                homem, e tratamos o seu com o respeito que ele merece.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <p className="text-white font-bold mb-2 uppercase text-sm tracking-widest">
                  Missão
                </p>
                <p className="text-sm text-zinc-500 text-zinc-500">
                  Sincronizar estilo e rotina através da tecnologia.
                </p>
              </div>
              <div>
                <p className="text-white font-bold mb-2 uppercase text-sm tracking-widest">
                  Visão
                </p>
                <p className="text-sm text-zinc-500">
                  Ser a maior rede de alta performance do Brasil.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
