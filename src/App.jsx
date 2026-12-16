import "./index.css";

function App() {
  const senatorsForConviction = [
    "Gatchalian",
    "Sotto III",
    "Aquino",
    "Hontiveros",
    "Lacson",
    "Lapid",
    "Pangilinan",
    "Tulfo, E.",
    "Tulfo, R.",
    "Escudero",
    "Villanueva",
    "Zubiri",
    "Villar, M.",
    "Ejercito",
    "Villar, C.",
    "Cayetano, A.",
    "Cayetano, P.",
  ];

  const senatorsMostLikelyToAcquit = ["Padilla", "Go", "Marcos"];
  const absentSenators = ["Dela Rosa", "Estrada", "Legarda", "Marcoleta"];

  return (
    <div className="flex h-dvh flex-col px-8 py-12 gap-8 bg-[#F2F4F7]">
      <header className="flex flex-col gap-2 ">
        <h1 className="text-5xl font-bold text-[#800000] border-b-2 border-[#800000] pb-2">
          SENATE IMPEACHMENT TRIAL
        </h1>
        <h2 className="text-center text-3xl font-medium">Verdict Forecast</h2>
      </header>
      <main className="w-full">
        <section className="flex gap-10">
          <div className="flex flex-col gap-3 flex-1">
            <div className="font-medium bg-green-800 text-white px-4 py-2 rounded-xl flex flex-col items-center justify-center gap-1">
              <h3 className="text-6xl">17</h3>
              <h4 className="text-3xl text-center">CONVICT</h4>
            </div>
            <ol className="grid grid-flow-col grid-rows-9 grid-cols-2 gap-2">
              {senatorsForConviction
                .sort((a, b) => a.localeCompare(b))
                .map((senator, index) => {
                  return (
                    <li
                      key={index}
                      className="text-2xl text-center font-medium p-2.5 rounded-lg bg-gray-300"
                    >
                      {senator}
                    </li>
                  );
                })}
            </ol>
          </div>
          <div className="flex flex-col gap-2 flex-1 items-center">
            <div className="w-full font-medium bg-red-800 text-white px-4 py-2 rounded-xl flex flex-col items-center justify-center gap-1">
              <h3 className="text-6xl">3</h3>
              <h4 className="text-3xl text-center">ACQUIT</h4>
            </div>
            <ol className="flex flex-col gap-2 w-1/2">
              {senatorsMostLikelyToAcquit
                .sort((a, b) => a.localeCompare(b))
                .map((senator, index) => {
                  return (
                    <li
                      key={index}
                      className="text-2xl text-center font-medium p-2.5 rounded-lg bg-gray-300"
                    >
                      {senator}
                    </li>
                  );
                })}
            </ol>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
