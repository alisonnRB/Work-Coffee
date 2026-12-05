import Image from "next/image";
import aboutCapa from "@/assets/aboutCapa.png";

export default function Capa() {
  return (
    <section className="relative flex items-center justify-center">
      <Image
        src={aboutCapa}
        alt="Café com pão feito pela WorkCoffee"
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        draggable={false}
        className="h-auto min-h-72 w-full object-cover"
      />

      <h1 className="absolute text-center text-[clamp(2rem,7vw,5rem)] leading-tight font-extrabold text-white drop-shadow-lg">
        SOBRE <br /> WORKCOFFEE
      </h1>
    </section>
  );
}
