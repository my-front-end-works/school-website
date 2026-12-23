"use client";

import Image from "next/image";
import { useState } from "react";
import { MdArrowDropDown } from "react-icons/md";

import Container from "../../ui/global/container";
import Navbar from "../nav";
import Dropdown from "../../ui/dropdown/header";

export default function Header() {
  const [isOpenDropdown, setIsOpenDropdown] = useState(false);

  const toggleDropdown = () => {
    setIsOpenDropdown((prev) => !prev);
  };

  return (
    <Container classname="w-full min-h-screen bg-[url('/header/banner.png')] bg-contain md:bg-center bg-no-repeat">
      <header className="w-full min-h-screen flex flex-col gap-36 pt-15">
        <nav>
          <Navbar />
        </nav>

        <section className="grid grid-cols-2 justify-center items-center">
          <div className="w-full h-auto flex flex-col gap-10">
            <p className="text-xl">Aqui, a educação parece algo divertido.</p>

            <h1 className="text-5xl">
              Cuidado, Brincadeira e Aprendizado Para os Pequenos
            </h1>

            <p className="text-xl">
              A Pequenos Exploradores oferece uma creche segura e acolhedora,
              com educadores atenciosos e aprendizado leve e divertido.
            </p>

            <div className="flex flex-row justify-start items-center gap-5">
              <button className="w-auto h-auto bg-green-600 hover:bg-green-700 hover:transition-transform hover:duration-200 rounded-full p-3">
                Explore nossos programas
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={toggleDropdown}
                  aria-expanded={isOpenDropdown}
                  aria-haspopup="true"
                  className="w-auto h-auto bg-white text-black rounded-full p-3 flex flex-row justify-center items-center gap-2 hover:bg-gray-100"
                >
                  Entre em contato
                  <MdArrowDropDown
                    className={`text-xl transition-transform duration-200 ${
                      isOpenDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpenDropdown && (
                  <div className="absolute top-full left-0 mt-2 z-50">
                    <Dropdown />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            <Image
              src="/header/crianças-banner.png"
              width={700}
              height={100}
              alt="Crianças brincando na creche Pequenos Exploradores"
              priority
            />
          </div>
        </section>
      </header>
    </Container>
  );
}
