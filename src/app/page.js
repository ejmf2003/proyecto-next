import Image from "next/image";

export default function Home() {
  return (
    <div className=" bg-amber-300 h-[150px]">
      <img src="/logo.png" alt="Logo" className="h-40" />
      <ul className="flex justify-end gap-4 pr-4">
        <li><a href="/">Inicio</a></li>
        <li><a href="/">Contacto</a></li>
        <li><a href="/">Nosotros</a></li>
        <li><a href="/">Ayuda</a></li>
      </ul>
    </div>
  );
}
