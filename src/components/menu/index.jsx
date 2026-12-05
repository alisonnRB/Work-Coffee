import Image from "next/image";
import Link from "next/link";

import barist from "@/assets/barist.png";
import menu from "@/script/menu";
import CoffeeCard from "./cardCoffee";

export default function Menu() {
  return (
    <section className="w-full bg-white px-4 py-16 text-black sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 w-fit lg:mb-16">
          <h2 className="border-b-4 border-black pr-6 text-2xl font-semibold whitespace-nowrap sm:text-4xl">
            COFFEE MENU
          </h2>
          <span aria-hidden="true" className="mt-1.5 block translate-x-8 border-b-4 border-black" />
        </div>

        <div className="flex flex-col gap-10 lg:flex-row">
          <aside className="order-last flex flex-col items-center gap-8 lg:order-first lg:w-1/4">
            <Image
              src={barist}
              alt="Barista da WorkCoffee preparando um café"
              sizes="(max-width: 1024px) 0px, 25vw"
              className="hidden h-auto w-full lg:block"
            />
            <Link
              href="/menu/coffee"
              className="w-full max-w-xs border-2 border-black py-3 text-center font-medium transition-colors hover:bg-black hover:text-white"
            >
              VER MENU COMPLETO
            </Link>
          </aside>

          <ul className="grid flex-1 content-start gap-x-8 gap-y-5 md:grid-cols-2">
            {menu.coffee.map((item, index) => (
              <li key={item.id} className={index >= 6 ? "hidden md:block" : undefined}>
                <CoffeeCard item={item} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
