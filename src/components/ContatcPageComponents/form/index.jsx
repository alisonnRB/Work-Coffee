"use client";

import { useState } from "react";

const fields = [
  { name: "name", type: "text", label: "Nome", autoComplete: "name" },
  { name: "email", type: "email", label: "Email", autoComplete: "email" },
  { name: "about", type: "text", label: "Assunto" },
  { name: "number", type: "tel", label: "Número", autoComplete: "tel" },
];

// 16px no celular evita o zoom automático do iOS ao focar o campo
const fieldClass = "w-full min-w-0 border border-black px-2 py-2 text-base sm:text-sm";

export default function Form() {
  const [sent, setSent] = useState(false);

  // Demonstração: nada é enviado, o formulário só confirma na tela
  function simulateSend(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  }

  return (
    <form onSubmit={simulateSend} onInput={() => setSent(false)} className="grid flex-1 grid-cols-1 grid-rows-[auto_auto_auto_auto_1fr_auto] gap-2 sm:grid-cols-2 sm:grid-rows-[auto_auto_1fr_auto]">
      {fields.map(({ label, ...field }) => (
        <input key={field.name} {...field} required aria-label={label} placeholder={label} className={fieldClass} />
      ))}
      <textarea
        name="message"
        required
        aria-label="Sua mensagem"
        placeholder="Sua mensagem"
        className={`${fieldClass} min-h-32 resize-none rounded-lg sm:col-span-2`}
      />
      <button type="submit" className="w-full border border-black p-2 font-bold transition-colors hover:bg-black hover:text-white sm:col-span-2">
        ENVIAR
      </button>
      <p role="status" className="text-sm font-medium empty:hidden sm:col-span-2">
        {sent && "Demonstração: sua mensagem não foi enviada."}
      </p>
    </form>
  );
}
