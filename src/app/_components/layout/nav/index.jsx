
import { options } from "@/app/_constants/options";
import Title from "../../ui/global/title";
import { IoShareSocial } from "react-icons/io5";
export default function Navbar() {
  return (
    <main className="w-full h-auto grid grid-cols-1 md:grid-cols-2">
      <div className="w-full md:w-1/3 flex flex-row items-center gap-5">
        <Title text="Pequenos Exploradores" />
      </div>

      <div className="hidden w-full h-auto md:flex flex-row gap-5 justify-end items-center">
        {options.map((value, index) => (
          <div key={index} className="w-auto h-auto flex flex-row gap-5">
            <h1 className="text-2xl cursor-pointer">{value.name}</h1>
          </div>
        ))}
        <button className="bg-white rounded-full p-2 text-black hover:bg-transparent hover:text-white transition-colors duration-300">
          <IoShareSocial />
        </button>
      </div>
    </main>
  );
}
