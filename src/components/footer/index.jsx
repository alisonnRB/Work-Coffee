import Image from "next/image";
import Link from "next/link";

import brand from "@/assets/workCoffeeBrand.png";
import facebook from "@/assets/facebook.svg";
import instagram from "@/assets/instagran.svg";
import Newsletter from "./newsletter";

const pages = [
  { href: "/about", label: "About" },
  { href: "/menu/coffee", label: "Menu" },
  { href: "/plans", label: "Plans" },
  { href: "/contact", label: "Contact" },
];

const social = [
  { href: "https://www.facebook.com/?locale=pt_BR", label: "Facebook", icon: facebook },
  { href: "https://www.instagram.com/", label: "Instagram", icon: instagram },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-green px-6 py-10 font-footer text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
        <section className="flex flex-col items-start justify-between gap-8">
          <Link href="/">
            <Image src={brand} alt="WorkCoffee" className="h-auto w-32 sm:w-40" />
          </Link>

          <div className="flex flex-col gap-2">
            <h2>Follow us:</h2>
            <div className="flex gap-4">
              {social.map(({ href, label, icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Image src={icon} alt="" className="size-8" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4 justify-self-center">
          <h2 className="text-2xl font-semibold">Páginas</h2>
          <nav aria-label="Rodapé" className="flex flex-col gap-2">
            {pages.map(({ href, label }) => (
              <Link key={href} href={href} className="hover:text-gold">
                {label}
              </Link>
            ))}
          </nav>
        </section>

        <section className="col-span-2 flex flex-col items-center gap-4 border-t border-white pt-6 md:col-span-1 md:items-start md:justify-self-end md:border-0 md:pt-0">
          <h2 className="text-2xl font-semibold">Newsletter</h2>
          <Newsletter />
        </section>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-center text-xs text-white/70">
        Site de demonstração: nenhuma compra, cobrança ou mensagem é real.
      </p>
    </footer>
  );
}
