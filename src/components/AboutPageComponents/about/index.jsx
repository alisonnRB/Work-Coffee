import Image from "next/image";

import mission from "@/assets/aboutMission.png";
import vision from "@/assets/aboutVision.png";

const blocks = [
  {
    title: "NOSSA MISSÃO",
    image: mission,
    alt: "Pessoa trabalhando na WorkCoffee com um café ao lado",
    text: "Na WorkCoffee, nossa missão é proporcionar um ambiente acolhedor, silencioso e inspirador onde nossos clientes possam trabalhar, estudar e relaxar com conforto. Valorizamos a produtividade, o bem-estar e a satisfação de cada pessoa que escolhe nosso espaço. Acreditamos que um ambiente bem projetado pode estimular a criatividade e a concentração, e nos dedicamos a oferecer o melhor em serviços e comodidades para tornar cada visita uma experiência única e gratificante.",
  },
  {
    title: "NOSSA VISÃO",
    image: vision,
    alt: "Café sobre um jornal na mesa de estudo",
    text: "Na WorkCoffee, prometemos oferecer um ambiente tranquilo e confortável que atende às necessidades de quem busca um espaço para trabalhar, estudar ou relaxar. Comprometemo-nos a manter um espaço limpo e organizado, fornecer um serviço amigável e de alta qualidade, e garantir que cada visita seja produtiva e agradável. Nossa equipe está sempre pronta para atender e superar as expectativas dos nossos clientes, criando um refúgio perfeito para a concentração e a criatividade.",
  },
];

export default function About() {
  return (
    <section className="py-10 text-black md:py-24">
      {blocks.map(({ title, image, alt, text }) => (
        <article key={title} className="group grid md:grid-cols-2">
          <Image
            src={image}
            alt={alt}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full max-h-80 w-full object-cover md:order-2 md:max-h-none md:group-even:order-1"
          />

          <div className="flex flex-col items-center justify-center gap-6 px-6 py-10 text-center md:order-1 md:px-[8%] md:group-even:order-2">
            <h2 className="text-2xl font-bold lg:text-3xl">{title}</h2>
            <p className="max-w-xl text-base font-medium md:text-sm lg:text-base xl:text-lg">{text}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
