import Image from "next/image";
import menuCapa from "@/assets/MenuCapa.png";

export default function Capa() {
  return (
    <section className="relative flex items-center justify-center">
      <Image
        src={menuCapa}
        alt="Café feito na WorkCoffee"
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        draggable={false}
        className="h-auto max-h-[80svh] min-h-64 w-full object-cover"
      />

      <h1 className="absolute text-center text-[clamp(3rem,10vw,6rem)] font-extrabold text-white drop-shadow-lg">
        MENU
      </h1>
    </section>
  );
}
