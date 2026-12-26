import Image from "next/image";
import { cards } from "@/app/_constants/cards-programs";

export default function CardsPrograms() {
  return (
    <main className="w-full flex flex-wrap justify-center gap-10 items-center">
      {cards.map((value, idx) => (
        <div key={idx} className="w-auto h-auto flex flex-col">
          <div className="relative w-auto md:w-90 h-64 flex justify-center items-end p-2">
            <Image
              src={value.image}
              alt={value.title}
              fill
              className="object-cover rounded-t-2xl"
              sizes="256px"
            />
            <div className="w-[80%] z-10 h-10 flex justify-center items-center rounded-full bg-green-600 text-black">
              {value.minYears}
            </div>
          </div>
          <div className="w-auto md:w-90 h-52 rounded-b-2xl bg-amber-50/10 text-black flex flex-col justify-center items-center gap-2 p-2 shadow">
            <h1 className="text-2xl ">{value.title}</h1>
            <p className="text-center">{value.paragraph}</p>
            <button className="text-red-500 text-xl">Leia Mais</button>
          </div>
        </div>
      ))}
    </main>
  );
}
