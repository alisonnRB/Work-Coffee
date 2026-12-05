import Link from "next/link";

import CardFood from "./cardFood";
import menu from "@/script/menu";

export default function Menu({ food }) {
  const items = menu[food] ?? [];

  if (items.length === 0) {
    return (
      <section className="flex flex-col items-center gap-4 px-6 pt-6 pb-24 text-center text-black">
        <h2 className="text-2xl font-bold">Em breve</h2>
        <p>Ainda estamos preparando esta parte do cardápio.</p>
        <Link href="/menu/coffee" className="border-2 border-black px-8 py-3 font-medium hover:bg-black hover:text-white">
          VER CAFÉS
        </Link>
      </section>
    );
  }

  return (
    <section className="px-4 pb-16 sm:px-8">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4 xl:grid-cols-5">
        {items.map((item) => (
          <li key={item.id}>
            <CardFood item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
