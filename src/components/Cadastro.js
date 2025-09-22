import Link from "next/link";

export default function Cadastro() {
  return (
    <div className="w-full min-h-screen relative bg-white overflow-hidden">
      <div className="w-full min-h-screen absolute bg-primary-blue">
        <img
          className="w-full h-screen absolute object-cover"
          src="bg-login.png"
        />
      </div>

      {/* Register Form Container - Positioned on the right side */}
      <div className="w-72 sm:w-80 md:w-84 lg:w-80 xl:w-[520px] 2xl:w-[580px] h-auto absolute right-6 sm:right-8 md:right-10 lg:right-12 xl:right-20 2xl:right-24 top-1/2 transform -translate-y-1/2">
        <div className="bg-white rounded-3xl p-6 sm:p-7 md:p-7 lg:p-4 xl:p-12 2xl:p-14 shadow-2xl max-h-[90vh] overflow-y-auto">
          {/* Title */}
          <div className="text-center mb-3 sm:mb-4 md:mb-4 lg:mb-1 xl:mb-8">
            <h1 className="text-lg sm:text-xl md:text-xl lg:text-base xl:text-4xl 2xl:text-5xl font-medium text-black leading-tight tracking-tight">
              Cadastre sua Conta
            </h1>
            <p className="text-xs sm:text-sm md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl font-normal text-gray-800 mt-2 sm:mt-2.5 md:mt-2.5 lg:mt-1 xl:mt-5 leading-tight">
              Preencha com seus detalhes a baixo para criar uma conta.
            </p>
          </div>

          {/* Name Field */}
          <div className="mb-3 sm:mb-4 md:mb-4 lg:mb-1.5 xl:mb-7">
            <label className="block text-xs sm:text-sm md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl font-medium text-black mb-1 sm:mb-1.5 md:mb-1.5 lg:mb-0.5 xl:mb-3">
              Nome
            </label>
            <div className="w-full h-9 sm:h-10 md:h-10 lg:h-8 xl:h-14 2xl:h-16 p-2 sm:p-2.5 md:p-2.5 lg:p-1.5 xl:p-4 rounded-lg outline outline-offset-[-1px] outline-gray-300 flex items-center">
              <input
                type="text"
                placeholder="Nome Completo"
                className="w-full text-xs sm:text-sm md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl font-normal text-gray-900 placeholder-gray-400 bg-transparent outline-none autofill:bg-transparent autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)] autofill:text-gray-900"
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="mb-3 sm:mb-4 md:mb-4 lg:mb-1.5 xl:mb-7">
            <label className="block text-xs sm:text-sm md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl font-medium text-black mb-1 sm:mb-1.5 md:mb-1.5 lg:mb-0.5 xl:mb-3">
              Endereço de Email
            </label>
            <div className="w-full h-9 sm:h-10 md:h-10 lg:h-8 xl:h-14 2xl:h-16 p-2 sm:p-2.5 md:p-2.5 lg:p-1.5 xl:p-4 rounded-lg outline outline-offset-[-1px] outline-gray-300 flex items-center">
              <input
                type="email"
                placeholder="email@exemplo.com"
                className="w-full text-xs sm:text-sm md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl font-normal text-gray-900 placeholder-gray-400 bg-transparent outline-none autofill:bg-transparent autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)] autofill:text-gray-900"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="mb-3 sm:mb-4 md:mb-4 lg:mb-1.5 xl:mb-7">
            <label className="block text-xs sm:text-sm md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl font-medium text-black mb-1 sm:mb-1.5 md:mb-1.5 lg:mb-0.5 xl:mb-3">
              Senha
            </label>
            <div className="w-full h-9 sm:h-10 md:h-10 lg:h-8 xl:h-14 2xl:h-16 p-2 sm:p-2.5 md:p-2.5 lg:p-1.5 xl:p-4 rounded-lg outline outline-gray-300 outline-offset-[-1px] flex items-center">
              <input
                type="password"
                placeholder="Senha"
                className="w-full text-xs sm:text-sm md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl font-normal text-gray-900 placeholder-gray-400 bg-transparent outline-none autofill:bg-transparent autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)] autofill:text-gray-900"
              />
            </div>
          </div>

          {/* Confirm Password Field */}
          <div className="mb-4 sm:mb-5 md:mb-5 lg:mb-2 xl:mb-8">
            <label className="block text-xs sm:text-sm md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl font-medium text-black mb-1 sm:mb-1.5 md:mb-1.5 lg:mb-0.5 xl:mb-3">
              Confirmar senha
            </label>
            <div className="w-full h-9 sm:h-10 md:h-10 lg:h-8 xl:h-14 2xl:h-16 p-2 sm:p-2.5 md:p-2.5 lg:p-1.5 xl:p-4 rounded-lg outline outline-gray-300 outline-offset-[-1px] flex items-center">
              <input
                type="password"
                placeholder="Confirmar senha"
                className="w-full text-xs sm:text-sm md:text-sm lg:text-xs xl:text-xl 2xl:text-2xl font-normal text-gray-900 placeholder-gray-400 bg-transparent outline-none autofill:bg-transparent autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)] autofill:text-gray-900"
              />
            </div>
          </div>

          {/* Create Account Button */}
          <div className="mb-4 sm:mb-5 md:mb-6 lg:mb-2 xl:mb-9">
            <button className="w-full h-10 sm:h-11 md:h-12 lg:h-9 xl:h-16 2xl:h-18 bg-primary-blue rounded-lg outline outline-offset-[-1px] outline-primary-blue flex justify-center items-center text-white text-xs sm:text-sm md:text-lg lg:text-sm xl:text-2xl 2xl:text-3xl font-medium hover:bg-blue-600 transition-colors">
              Criar Conta
            </button>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <span className="text-xs sm:text-sm md:text-lg lg:text-sm xl:text-2xl 2xl:text-3xl font-medium text-gray-600">
              Já possui uma conta?{" "}
            </span>
            <Link
              href="/login"
              className="text-xs sm:text-sm md:text-lg lg:text-sm xl:text-2xl 2xl:text-3xl font-medium underline text-black hover:text-primary-blue transition-colors"
            >
              Entre aqui!
            </Link>
          </div>
        </div>
      </div>

      {/* Logo */}
      <Link
        href="/"
        className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 lg:top-10 lg:left-10 xl:top-12 xl:left-12 2xl:top-16 2xl:left-16"
      >
        <img
          className="w-32 h-16 sm:w-40 sm:h-20 md:w-48 md:h-24 lg:w-56 lg:h-28 xl:w-64 xl:h-32 2xl:w-72 2xl:h-36 object-contain"
          src="logo_light.png"
          alt="Logo"
        />
      </Link>
    </div>
  );
}
