import Link from "next/link";

export default function Cadastro() {
  return (
    <div className="w-[1920px] h-[918px] relative bg-white overflow-hidden">
      <div className="w-[1920px] h-[918px] left-0 top-0 absolute bg-primary-blue">
        <img className="w-full h-screen absolute" src="bg-login.png" />
      </div>
      <div className="w-[662px] h-[692px] left-[1017px] top-[79px] absolute">
        <div className="w-[662px] h-[692px] left-0 top-0 absolute bg-white rounded-3xl"></div>
        <div className="left-[111px] top-[141px] absolute justify-start text-text-black text-base font-medium text-black">
          Nome
        </div>
        <div className="w-96 h-11 p-2.5 left-[111px] top-[168px] absolute rounded-lg outline outline-gray-300 outline-offset-[-1px] outline-lines inline-flex justify-start items-center gap-2.5">
          <div className="justify-start text-text-light text-base font-normal text-gray-400">
            Nome Completo
          </div>
        </div>
        <div className="left-[187px] top-[43px] absolute justify-start  text-3xl font-normal text-black">
          Cadastre sua Conta
        </div>
        <div className="w-96 h-11 p-2.5 left-[111px] top-[264px] absolute rounded-lg outline outline-gray-300 outline-offset-[-1px] outline-lines inline-flex justify-start items-center gap-2.5">
          <div className="justify-start text-text-light text-base font-normal text-gray-400">
            email@exemplo.com
          </div>
        </div>
        <div className="left-[111px] top-[237px] absolute justify-start text-text-black text-base font-medium text-black">
          Endereço de Email
        </div>
        <div className="left-[111px] top-[338px] absolute justify-start text-text-black text-base font-medium text-black">
          Senha
        </div>
        <div className="w-96 h-11 p-2.5 left-[111px] top-[366px] absolute rounded-lg outline outline-gray-300 outline-offset-[-1px] outline-lines inline-flex justify-start items-center gap-2.5">
          <div className="justify-start text-text-light text-base font-normal text-gray-400">
            Senha
          </div>
        </div>
        <div className="left-[112px] top-[440px] absolute justify-start text-text-black text-base font-medium text-black">
          Confirmar senha
        </div>
        <div className="w-96 h-11 p-2.5 left-[112px] top-[468px] absolute rounded-lg outline outline-gray-300 outline-offset-[-1px] outline-lines inline-flex justify-start items-center gap-2.5">
          <div className="justify-start text-text-light text-base font-normal text-gray-400">
            Confirmar senha
          </div>
        </div>

        <div className="w-96 h-11 p-2.5 left-[112px] top-[556px] absolute bg-primary-blue rounded-lg outline outline-offset-[-1px] outline-primary-blue inline-flex justify-center items-center gap-2.5">
          <div className="justify-start text-white text-lg font-medium">
            Criar Conta
          </div>
        </div>
        <div className="left-[201px] top-[619px] absolute justify-start text-text-light text-lg font-medium text-gray-600">
          Já possui uma conta?
        </div>
        <Link
          href="/login"
          className="left-[378px] top-[619px] absolute justify-start text-text-black text-lg font-medium text-black underline"
        >
          Entre aqui!
        </Link>
        <div className="left-[122px] top-[63px] absolute justify-start text-text-light text-base font-normal text-gray-800 leading-[64px] tracking-tight">
          Preencha com seus detalhes a baixo para criar uma conta.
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
