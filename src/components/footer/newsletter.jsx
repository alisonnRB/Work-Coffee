"use client";

import Image from "next/image";
import { useState } from "react";

import send from "@/assets/emailSend.svg";

export default function Newsletter() {
  const [sent, setSent] = useState(false);

  // Demonstração: nenhum e-mail é coletado ou enviado
  function simulateSubscribe(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  }

  return (
    <form onSubmit={simulateSubscribe} onInput={() => setSent(false)} className="flex w-full max-w-xs flex-wrap items-center gap-3">
      <input
        type="email"
        name="email"
        required
        aria-label="Seu e-mail"
        placeholder="Email"
        className="min-w-0 flex-1 bg-white px-2 py-2 text-black"
      />
      <button type="submit" aria-label="Inscrever na newsletter" className="shrink-0">
        <Image src={send} alt="" className="size-8" />
      </button>
      <p role="status" className="w-full text-sm empty:hidden">
        {sent && "Demonstração: nenhuma inscrição foi feita."}
      </p>
    </form>
  );
}
