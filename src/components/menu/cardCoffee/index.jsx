import Image from "next/image";

export default function CoffeeCard({ item }) {
  return (
    <div className="flex items-center gap-3">
      <Image src={item.src} alt="" className="size-14 shrink-0 object-contain" />

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <h3 className="text-sm font-semibold sm:text-base">{item.nome}</h3>
          <span aria-hidden="true" className="min-w-4 flex-1 border-b-2 border-gold" />
          <p className="text-sm font-semibold whitespace-nowrap text-gold sm:text-base">R$ {item.price}</p>
        </div>

        <p className="text-xs font-medium sm:text-sm">{item.desc}</p>
      </div>
    </div>
  );
}
