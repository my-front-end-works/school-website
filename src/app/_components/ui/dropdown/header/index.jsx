export default function Dropdown() {
  return (
    <div className="w-64 p-4 bg-white rounded-xl shadow-lg border border-gray-100">
      <ul className="flex flex-col gap-3">
        <li>
          <a
            href="https://wa.me/"
            className="block text-black hover:text-green-600 transition-colors"
          >
            WhatsApp
          </a>
        </li>

        <li>
          <a
            href="mailto:"
            className="block text-black hover:text-green-600 transition-colors"
          >
            E-mail
          </a>
        </li>

        <li>
          <a
            href="#contato"
            className="block text-black hover:text-green-600 transition-colors"
          >
            Formulário de contato
          </a>
        </li>
      </ul>
    </div>
  );
}
