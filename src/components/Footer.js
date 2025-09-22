import DevCard from "./dev-card";

function Footer() {
  return (
    <footer className="bg-white w-full h-96 pt-1 ">
      <div className="mx-auto px-4 mt-9  ">
        <section className="flex flex-col items-center justify-center mb-15 gap-8 md:flex-row md:justify-between pl-20">
          <div className="flex flex-col items-start md:ml-0 lg:ml-8">
            <div className=" text-black">
              <h2 className="text-center font-bold text-xl md:text-left md:text-lg">
                Desenvolvido por
              </h2>
              <ul className="mt-4 flex gap-4">
                <DevCard
                  name="João Matuszevski"
                  link="https://github.com/JoaoOLMdev"
                  img="https://avatars.githubusercontent.com/u/144689188?s=96&v=4"
                />{" "}
                <DevCard
                  name="Natan Pederzolli"
                  link="https://github.com/Sasutan"
                  img="https://avatars.githubusercontent.com/u/103868377?v=4"
                />{" "}
              </ul>
            </div>
          </div>

          <div className="space-y-8 text-center md:text-right text-black md:mr-0 lg:mr-8">
            <nav className="flex flex-col gap-2">
              <h2 className="text-xl font-bold md:text-2xl">Seções</h2>
              <div
                className="hover:underline text-lg md:text-xl cursor-pointer transition-all duration-200"
                prefetch
                href="/"
              >
                Home
              </div>
              <div
                className="hover:underline text-lg md:text-xl cursor-pointer transition-all duration-200"
                prefetch
                href="/servicos"
              >
                Serviços
              </div>
              <div
                className="hover:underline text-lg md:text-xl cursor-pointer transition-all duration-200"
                prefetch
                href="/perfil"
              >
                Meu Perfil
              </div>
            </nav>
          </div>
        </section>

        <div className="mt-5 pl-15 flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-right">
          <img
            src="/logo_dark.png"
            alt="Logo"
            className="max-w-[200px] md:max-w-[300px] "
          />
          <p className="max-w-[600px] text-lg  text-black">
            © 2025. Todos os direitos reservados. Projeto idealizado por
            estudantes do 5º semestre do curso de Análise e Desenvolvimento de
            Sistemas.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
