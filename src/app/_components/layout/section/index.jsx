import Container from "../../ui/global/container";
import { IoFlowerOutline } from "react-icons/io5";
import CardsPrograms from "../../ui/cards/cards-programs";


export default function Section() {
  return (
    <Container>
      <section className="w-full min-h-screen grid grid-rows-[auto_auto_1fr] gap-8 pt-8 md:pt-15">
        <article className="flex w-full h-auto justify-center items-center text-red-500 text-sm gap-2">
          <IoFlowerOutline className="font-bold" />
          <h1>Programas que nós ofertamos</h1>
        </article>
        <article className="flex w-full h-auto justify-center items-center text-black text-4xl flex-col text-center">
          <h1>Programas de Creche </h1>
          <h2>Pensados ​Para Cada Etapa</h2>
        </article>
        <article className="">
          <CardsPrograms />
        </article>
      </section>
    </Container>
  );
}
