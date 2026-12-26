"use client";

import Image from "next/image";
import { useState } from "react";
import { MdArrowDropDown } from "react-icons/md";
import { SiPolestar } from "react-icons/si";

import Container from "../../ui/global/container";
import Navbar from "../nav";
import Dropdown from "../../ui/dropdown/header";

export default function Header() {
  const [isOpenDropdown, setIsOpenDropdown] = useState(false);

  const toggleDropdown = () => {
    setIsOpenDropdown((prev) => !prev);
  };

  return (
    <Container classname=" bg-[url('/header/banner.png')] bg-cover bg-center bg-no-repeat">
      <header className="w-full min-h-screen flex flex-col gap-12 md:gap-36 pt-8 md:pt-15">
        <nav className="w-full">
          <Navbar />
        </nav>

        <section className="w-full grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* Conteúdo */}
          <div className="w-full flex flex-col gap-6 md:gap-10">
            <p className="text-lg md:text-2xl flex flex-row items-center gap-2">
              <span className="text-yellow-400">
                <SiPolestar />
              </span>
              Aqui, a educação parece algo divertido.
            </p>

            <h1 className="text-3xl md:text-6xl">
              Cuidado, Brincadeira e Aprendizado Para os Pequenos
            </h1>

            <p className="text-base md:text-2xl">
              A Pequenos Exploradores oferece uma creche segura e acolhedora,
              com educadores atenciosos e aprendizado leve e divertido.
            </p>

            {/* Botões */}
            <div className="flex flex-wrap flex-row justify-start items-center gap-4">
              <button
                type="button"
                className="bg-green-600 hover:bg-green-700 transition-colors rounded-full p-3 text-white cursor-pointer"
              >
                Explore nossos programas
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={toggleDropdown}
                  aria-expanded={isOpenDropdown}
                  aria-haspopup="true"
                  className="bg-white text-black rounded-full p-3 flex items-center gap-2 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Entre em contato
                  <MdArrowDropDown
                    className={`text-xl transition-transform duration-200 ${
                      isOpenDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpenDropdown && (
                  <div className="absolute top-full left-0 mt-2 z-50 cursor-pointer">
                    <Dropdown />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Imagem */}
          <div className="hidden relative w-full md:flex justify-center items-center">
            <Image
              src="/header/crianças-banner.png"
              width={700}
              height={100}
              alt="Crianças brincando na creche Pequenos Exploradores"
              priority
              className="w-full h-auto object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </section>
      </header>
    </Container>
  );
}
