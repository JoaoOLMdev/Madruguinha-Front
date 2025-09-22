export default function Hero() {
  return (
    <div>
      <section className="w-full h-96 bg-white flex flex-col justify-evenly items-center gap-6">
        <div>
          <p className="text-center justify-start text-Black text-3xl text-black font-semibold ">
            Sempre de prontidão, a qualquer hora da noite
          </p>
          <p className="text-center justify-start text-grey text-2xl text-gray-500 font-normal ">
            No Madruguinha você encontra a solução.
          </p>
        </div>
        <button className="btn btn-xl bg-primary-blue hover:bg-blue-800 rounded-4xl">
          Veja todos os nossos serviços
        </button>
      </section>
      <section className="w-full h-106 bg-primary-blue flex flex-col justify-evenly items-center gap-">
        <p className=" text-white text-4xl font-normal pt-6">
          ...ou escolha entre os mais acessados.
        </p>
        <div className="w-full h-106 bg-primary-blue flex justify-evenly items-center gap-6">
          <div className="w-96 h-56 bg-[#1791FF] transition-transform duration-200 ease-in-out hover:scale-125 rounded-lg">
            <p className="text-4xl font-semibold ml-5 mt-2 absolute ">
              Encanador
            </p>
            <div className="flex justify-between items-center gap-5 mt-5">
              <button className="btn btn-outline rounded-2xl hover:bg-primary-blue ml-4">
                Saiba Mais
              </button>
              <img src="/chave_griffo.png" alt="Encanador" className="w-65 " />
            </div>
          </div>
          <div className="w-96 h-56 bg-[#1791FF] transition-transform duration-200 ease-in-out hover:scale-125 rounded-lg">
            <p className="text-4xl font-semibold ml-5 mt-2 absolute ">
              Reboque
            </p>
            <div className="flex justify-between items-center gap-5 mt-20">
              <button className="btn btn-outline rounded-2xl hover:bg-primary-blue ml-4">
                Saiba Mais
              </button>
              <img src="/guincho.png" alt="Reboque" className="w-60 " />
            </div>
          </div>
          <div className="w-96 h-56 bg-[#1791FF] transition-transform duration-200 ease-in-out hover:scale-125 rounded-lg">
            <p className="text-4xl font-semibold ml-5 mt-2 absolute ">
              Chaveiro
            </p>
            <div className="flex justify-between items-center gap- mt-5">
              <button className="btn btn-outline rounded-2xl hover:bg-primary-blue ml-4 mt-14">
                Saiba Mais
              </button>
              <img src="/fechadura.png" alt="Encanador" className="w-55 pl-5" />
            </div>
          </div>
        </div>
      </section>
      <section className="w-full h-[801px] bg-white flex justify-around">
        <img src="/encanador.png" alt="encanador" className="" />
        <div className="flex flex-col justify-evenly items-center gap-6 ml-20 mt-20">
          <div>
            <h1 className="w-[1133px] h-40 justify-start text-black text-5xl font-bold ">
              Você é um prestador de serviços e gostaria de se tornar nosso
              parceiro?
            </h1>
            <p className="w-[838px] justify-start text-gray-500 text-center text-4xl font-medium">
              Clique abaixo e descubra como transformar o seu negócio.
            </p>
          </div>
          <button className="w-80 h-24 text-4xl bg-primary-blue rounded-[55px]">
            Saiba Mais
          </button>
        </div>
      </section>
    </div>
  );
}
