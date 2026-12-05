import Capa from "@/components/MenuPageComponents/capa";
import Filter from "@/components/MenuPageComponents/filter";
import MenuS from "@/components/MenuPageComponents/menu";
import menu from "@/script/menu";

export const metadata = { title: "Menu" };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(menu).map((type) => ({ type }));
}

export default async function Menu({ params }) {
  const { type } = await params;

  return (
    <main className="flex flex-col bg-white">
      <Capa />
      <Filter food={type} />
      <MenuS food={type} />
    </main>
  );
}
