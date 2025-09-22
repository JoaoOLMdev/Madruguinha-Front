import Link from "next/link";

export default function Navbar() {
  return (
    <div className="w-full h-28 bg-white flex  items-center justify-between px-20 sticky top-0 z-50 ">
      <img className="w-60 h-28" src="/logo_dark.png" alt="Logo" />
      <div className="flex justify-center items-center gap-6">
        <Link href="/cadastro" prefetch={false} className="w-28 text-center justify-start text-primary-blue text-xl font-normal ">
          Criar Conta
        </Link>
        <div className="w-0.5 h-7 bg-primary-blue"></div>
        <Link
          href="/login"
          prefetch={false}
          className="btn btn-lg w-26 bg-primary-blue hover:bg-blue-800 rounded-xl"
        >
          Entrar
        </Link>
      </div>
    </div>
  );
}
