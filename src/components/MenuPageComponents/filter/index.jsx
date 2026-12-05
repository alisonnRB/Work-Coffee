import Image from "next/image";
import Link from "next/link";

import switOn from "@/assets/switOn.svg";
import switOff from "@/assets/switOff.svg";
import saltOn from "@/assets/saltOn.svg";
import saltOff from "@/assets/saltOff.svg";
import coffeeOn from "@/assets/CoffeeOn.svg";
import coffeeOff from "@/assets/CoffeeOff.svg";

const filters = [
  { type: "coffee", label: "Cafés", on: coffeeOn, off: coffeeOff },
  { type: "salt", label: "Salgados", on: saltOn, off: saltOff },
  { type: "swit", label: "Doces", on: switOn, off: switOff },
];

export default function Filter({ food }) {
  return (
    <nav aria-label="Categorias do menu" className="flex justify-center gap-8 py-10 sm:gap-20">
      {filters.map(({ type, label, on, off }) => (
        <Link
          key={type}
          href={`/menu/${type}`}
          scroll={false}
          aria-current={food === type ? "page" : undefined}
          className="flex w-20 flex-col items-center justify-end gap-2 text-sm text-black aria-[current=page]:font-bold"
        >
          <Image src={food === type ? on : off} alt="" className="h-12 w-auto" />
          {label}
        </Link>
      ))}
    </nav>
  );
}
