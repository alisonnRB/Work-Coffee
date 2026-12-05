import Image from "next/image";

import contactCapa from "@/assets/contactCapa.png";
import tel from "@/assets/Phone.svg";
import email from "@/assets/Email.svg";
import wpp from "@/assets/whatsapp.svg";
import location from "@/assets/Location.svg";

import Contact from "@/components/ContatcPageComponents/contact";
import Form from "@/components/ContatcPageComponents/form";

export const metadata = { title: "Contato" };

const contacts = [
  { image: tel, title: "Telefone", info: "+99 99 99999-9999" },
  { image: email, title: "Email", info: "contato.cafe@gmail.com" },
  { image: wpp, title: "Whatsapp", info: "+99 99 99999-9999" },
  { image: location, title: "Localização", info: "Rua Arnaldo Berreira, 230, São Paulo - SP" },
];

export default function ContactPage() {
  return (
    <main className="relative flex flex-col items-center justify-center px-4 pt-20 pb-12 lg:min-h-[max(100svh,44rem)]">
      <Image
        src={contactCapa}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        draggable={false}
        className="object-cover"
      />
      <h1 className="sr-only">Contato</h1>

      <div className="relative grid w-full max-w-md gap-4 text-black lg:max-w-4xl lg:grid-cols-[2fr_3fr]">
        <ul className="flex flex-col justify-between gap-4">
          {contacts.map((contact) => (
            <li key={contact.title} className="flex flex-1">
              <Contact {...contact} />
            </li>
          ))}
        </ul>

        <section className="flex flex-col gap-4 rounded-lg bg-white p-5">
          <h2 className="font-bold">ENVIE SUA MENSAGEM</h2>
          <Form />
        </section>
      </div>
    </main>
  );
}
