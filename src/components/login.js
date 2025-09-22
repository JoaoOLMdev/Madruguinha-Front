import Link from "next/link";

export default function Login() {
  return (
    <div className="w-[1920px] h-[918px] relative bg-white overflow-hidden">
      <div className="w-[1920px] h-[918px] left-0 top-0 absolute bg-primary-blue"></div>
      <img className="w-full h-screen absolute" src="bg-login.png" />
      <div className="w-[662px] h-[511px] left-[966px] top-[193px] absolute">
        <div className="w-[662px] h-[511px] left-0 top-0 absolute bg-white rounded-3xl"></div>
        <div className="w-96 h-11 p-2.5 left-[112px] top-[168px] absolute rounded-lg outline outline-offset-[-1px] outline-lines outline-gray-300 inline-flex justify-start items-center gap-2.5">
          <div className="justify-start  font-normal text-gray-400">
            email@exemplo.com
          </div>
        </div>
        <div className="left-[112px] top-[140px] absolute justify-start text-text-black text-base font-medium text-black">
          Endereço de Email
        </div>
        <div className="left-[112px] top-[235px] absolute justify-start text-text-black text-base font-medium text-black">
          Senha
        </div>
        <div className="w-96 h-11 p-2.5 left-[112px] top-[263px] absolute rounded-lg outline outline-gray-300 outline-offset-[-1px] outline-lines inline-flex justify-start items-center gap-2.5">
          <div className="justify-start text-text-light text-base font-normal text-gray-400">
            Senha
          </div>
        </div>
        <div className="w-96 h-11 p-2.5 left-[112px] top-[358px] absolute bg-primary-blue rounded-lg outline  outline-offset-[-1px] outline-primary-blue inline-flex justify-center items-center gap-2.5">
          <button className="justify-start text-white text-lg font-medium">
            Entrar
          </button>
        </div>
        <div className="left-[186px] top-[421px] absolute justify-start text-text-light text-lg font-medium text-gray-600">
          Não possui uma conta?
        </div>
        <Link
          href="/cadastro"
          className="left-[380px] top-[421px] absolute justify-start text-text-black text-lg font-medium underline text-black"
        >
          Registre-se
        </Link>
        <div className="left-[149px] top-[76px] absolute justify-start text-text-light text-base font-normal leading-[64px] tracking-tight text-gray-800">
          Digite seu email e senha abaixo para conectar-se
        </div>
        <div className="w-96 h-28 left-[144px] top-[35px] absolute justify-start text-text-black text-3xl font-medium  leading-[64px] tracking-tight text-black">
          Conecte-se a sua Conta
        </div>
      </div>
      <Link href="/">
        <img
          className="w-64 h-32 left-[22px] top-[18px] absolute"
          src="logo_light.png"
        />
      </Link>
    </div>
  );
}
