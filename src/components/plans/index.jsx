import Image from "next/image";
import Link from "next/link";

import plans from "@/assets/plans.png";

export default function Plans() {
  return (
    <section className="relative flex min-h-[28rem] w-full flex-col justify-between gap-10 px-6 py-10 font-semibold text-white sm:px-10 lg:min-h-[59vw] lg:py-16">
      <Image
        src={plans}
        alt="Café ao lado de um caderno em um dia de trabalho"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/30" />

      <div className="relative">
        <h2 className="text-[clamp(1.75rem,5vw,5rem)] leading-tight">
          TRABALHE COM UM <br /> BOM CAFÉ
        </h2>
        <p className="mt-2 text-[clamp(1.125rem,2vw,2rem)] text-gold">R$ 5,00 /h</p>
      </div>

      <div className="relative flex flex-col items-center gap-6">
        <p className="max-w-[75%] text-center text-[clamp(1rem,2.4vw,2.5rem)]">
          O WorkCoffee oferece um ambiente ideal para trabalhar, estudar e relaxar. Confira também os planos para
          acesso ao nosso café
        </p>
        <Link
          href="/plans"
          className="bg-red px-10 py-3 text-[clamp(1rem,2.4vw,2.5rem)] transition hover:brightness-150"
        >
          VER PLANOS
        </Link>
      </div>
    </section>
  );
}
