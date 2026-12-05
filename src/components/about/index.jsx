import Image from "next/image";
import Link from "next/link";

import room from "@/assets/aboutImage.png";
import blob from "@/assets/aboutForm.svg";

export default function About() {
  return (
    <section className="relative z-10 w-full">
      <Image
        src={room}
        alt="Ambiente da WorkCoffee para trabalhar"
        sizes="100vw"
        draggable={false}
        className="h-auto min-h-56 w-full object-cover"
      />

      {/* Forma orgânica só no desktop; em telas menores vira um bloco sólido */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-x-clip lg:block">
        <Image src={blob} alt="" draggable={false} className="absolute top-[-8%] right-[-15%] h-auto w-[75%]" />
      </div>

      <div className="flex flex-col items-center gap-6 bg-red px-6 py-12 text-center text-white sm:px-16 lg:absolute lg:inset-y-0 lg:right-[6%] lg:left-[51%] lg:justify-center lg:gap-[2vw] lg:bg-transparent lg:p-0">
        <h2 className="text-2xl font-bold sm:text-3xl lg:text-[clamp(1.75rem,2.7vw,4rem)]">
          SOBRE A WORK COFFEE
        </h2>

        <p className="max-w-xl text-base font-medium lg:max-w-[85%] lg:text-[clamp(0.875rem,1.25vw,1.5rem)]">
          Na WorkCoffee, acreditamos na criação do ambiente perfeito para você ler, estudar ou trabalhar em paz.
          Nosso café oferece um ambiente sereno e tranquilo, projetado para ajudar você a se concentrar e relaxar.
          Esteja você aqui para saborear nosso café cuidadosamente preparado, desfrutar de uma bebida quente ou
          saborear uma de nossas deliciosas refeições, estamos empenhados em fornecer a você um espaço confortável
          e produtivo.
        </p>

        <Link
          href="/about"
          className="w-full max-w-xs border-2 border-white py-3 font-medium transition-colors hover:bg-white hover:text-red"
        >
          LER MAIS
        </Link>
      </div>
    </section>
  );
}
