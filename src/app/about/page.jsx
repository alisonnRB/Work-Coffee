import Capa from "@/components/AboutPageComponents/capa";
import AboutText from "@/components/AboutPageComponents/about";

export const metadata = { title: "Sobre" };

export default function About() {
  return (
    <main className="flex w-full flex-col bg-white">
      <Capa />
      <AboutText />
    </main>
  );
}
