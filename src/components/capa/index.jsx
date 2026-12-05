import Image from "next/image";

import capaCafe from "@/assets/capaCafe.png";
import capaFundo from "@/assets/capaFundo.png";
import capaLogo from "@/assets/capaLogo.png";
import grao1 from "@/assets/graoDeCafe1.png";
import grao2 from "@/assets/graoDeCafe2.png";
import grao3 from "@/assets/graoDeCafe3.png";
import grao4 from "@/assets/graoDeCafe4.png";

const graos = [
  { src: grao1, duration: "2s", direction: "alternate-reverse" },
  { src: grao2, duration: "6s", direction: "alternate-reverse" },
  { src: grao3, duration: "3s", direction: "alternate" },
  { src: grao4, duration: "7s", direction: "alternate" },
];

// Todas as camadas dividem a mesma largura; no celular a arte é ampliada
// para o logo continuar legível.
const layer = "absolute top-0 left-0 h-auto w-full select-none";
const sizes = "(max-width: 640px) 130vw, 100vw";

export default function Capa() {
  return (
    <section className="relative isolate aspect-square w-full overflow-hidden sm:aspect-[1440/1000]">
      <h1 className="sr-only">WorkCoffee: coffee for a good work</h1>

      <div className="absolute inset-x-[-15%] top-[10%] aspect-[1440/1288] sm:inset-x-0 sm:top-0">
        <Image
          src={capaLogo}
          alt=""
          sizes={sizes}
          loading="eager"
          fetchPriority="high"
          draggable={false}
          className={`${layer} z-40 drop-shadow-[0_0_1rem_#000000a2]`}
        />
        <Image
          src={capaCafe}
          alt="Café com latte art sendo servido"
          sizes={sizes}
          loading="eager"
          draggable={false}
          className={`${layer} z-30`}
        />
        <Image
          src={capaFundo}
          alt=""
          sizes={sizes}
          loading="eager"
          draggable={false}
          className={`${layer} z-10 motion-safe:animate-fundo`}
        />

        {graos.map(({ src, duration, direction }) => (
          <Image
            key={src.src}
            src={src}
            alt=""
            sizes={sizes}
            loading="eager"
            draggable={false}
            style={{ animationDuration: duration, animationDirection: direction }}
            className={`${layer} z-20 drop-shadow-[0_0_1rem_#000000a2] motion-safe:animate-grao`}
          />
        ))}
      </div>
    </section>
  );
}
