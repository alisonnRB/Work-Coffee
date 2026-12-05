"use client";

import { useId, useRef } from "react";

export default function BuyButton({ plan }) {
  const dialog = useRef(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current.showModal()}
        className="w-[70%] border border-black py-3 font-extrabold transition-colors hover:bg-black hover:text-white"
      >
        ADQUIRIR
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto w-[min(90vw,24rem)] rounded-xl bg-white p-6 text-center text-black backdrop:bg-black/70"
      >
        <h3 id={titleId} className="text-xl font-extrabold">
          SITE DE DEMONSTRAÇÃO
        </h3>
        <p className="my-4 font-medium">
          O {plan} não está à venda. Nenhuma compra ou cobrança é feita aqui.
        </p>
        <form method="dialog">
          <button className="w-full border border-black py-2 font-extrabold hover:bg-black hover:text-white">
            FECHAR
          </button>
        </form>
      </dialog>
    </>
  );
}
