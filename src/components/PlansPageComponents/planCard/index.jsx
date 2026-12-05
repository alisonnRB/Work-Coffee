import BuyButton from "./buyButton";

export default function PlanCard({ title, price, benefits, accent, popular = false }) {
  return (
    <article className="flex w-full max-w-sm flex-col items-center gap-3 text-black">
      {/* Nos cards sem selo, o espaço reservado só existe no layout lado a lado */}
      <p
        className={`text-3xl font-extrabold text-gold ${popular ? "" : "invisible hidden md:block"}`}
        aria-hidden={popular ? undefined : true}
      >
        POPULAR
      </p>

      <div className="flex w-full flex-col items-center gap-6 rounded-xl bg-white py-6 text-center">
        <h2 className="text-lg font-extrabold lg:text-xl">{title}</h2>

        <p className={`w-[104%] px-2 py-8 text-2xl font-extrabold text-white lg:text-3xl ${accent}`}>{price}</p>

        <ul className="flex min-h-14 flex-col justify-center gap-1 px-6 font-extrabold lg:text-lg">
          {benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>

        <BuyButton plan={title} />
      </div>
    </article>
  );
}
