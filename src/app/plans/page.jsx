import Image from "next/image";

import plansCapa from "@/assets/plansCapa.png";
import PlanCard from "@/components/PlansPageComponents/planCard";

export const metadata = { title: "Planos" };

export default function Plans() {
  return (
    <main className="relative flex flex-col items-center justify-center bg-black px-6 pt-20 pb-16 md:min-h-[max(100svh,44rem)]">
      <Image
        src={plansCapa}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        draggable={false}
        className="object-cover"
      />
      <h1 className="sr-only">Planos WorkCoffee</h1>

      <div className="relative flex w-full max-w-4xl flex-col items-center gap-8 md:flex-row md:items-start md:justify-center md:gap-[10%]">
        <PlanCard
          title="PLANO EXPRESSO"
          price="R$ 200,00 p/mês"
          benefits={["ENTRADA LIVRE TODOS OS DIAS"]}
          accent="bg-red"
          popular
        />
        <PlanCard
          title="PLANO TO WORK"
          price="R$ 400,00 p/mês"
          benefits={["ENTRADA LIVRE TODOS OS DIAS", "CAFÉ LIBERADO"]}
          accent="bg-green"
        />
      </div>
    </main>
  );
}
