import Image from "next/image";

export default function Contact({ image, title, info }) {
  return (
    <div className="flex w-full items-center gap-4 rounded-lg bg-white p-4">
      <Image src={image} alt="" className="size-7 shrink-0 object-contain" />

      <div className="flex min-w-0 flex-col font-bold">
        <h2>{title}</h2>
        <p className="break-words">{info}</p>
      </div>
    </div>
  );
}
