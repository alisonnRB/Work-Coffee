import Image from "next/image";

export default function CardFood({ item }) {
  return (
    <article className="flex h-full flex-col bg-gold/20 p-2 text-black shadow-[0_0_10px_0_#00000013] sm:p-3">
      <Image src={item.img} alt={item.nome} className="mb-2 aspect-[2/3] h-auto w-full object-cover" />
      <h2 className="text-sm font-bold sm:text-base">{item.nome}</h2>
      <p className="text-gold">R$ {item.price}</p>
    </article>
  );
}
