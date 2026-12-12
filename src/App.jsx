import "./index.css";

function App() {
  const senatorsMostLikelyToConvict = [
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
  ];
  const senatorsLeaningToConvict = ["Villanueva"];

  const senatorsUncertain = ["Zubiri", "Villar, M.", "Ejercito"];

  const senatorsLeaningToAcquit = [
    "Villar, C.",
    "Cayetano, A.",
    "Cayetano, P.",
  ];

  const senatorsMostLikelyToAcquit = ["Padilla", "Go", "Marcos"];

  return (
    <div className="flex h-dvh flex-col  px-8 py-12 gap-8">
      <header className="text-center flex flex-col gap-2">
        <h1 className="text-4xl font-bold text-[#800000]">
          SENATE IMPEACHMENT TRIAL OF VP SARA DUTERTE
        </h1>
        <h2 className="text-2xl font-medium">Where The Senators Stand</h2>
      </header>
      <main className="w-full">
        <section className="flex justify-between gap-6">
          <div className="flex flex-col gap-3 flex-1">
            <div className="font-medium bg-green-800 text-white px-4 py-2 rounded-xl flex flex-col items-center justify-center gap-1">
              <h3 className="text-5xl">10</h3>
              <h4 className="text-sm text-center">VERY LIKELY TO CONVICT</h4>
            </div>
            <ol className="flex flex-col gap-2">
              {senatorsMostLikelyToConvict
                .sort((a, b) => a.localeCompare(b))
                .map((senator, index) => {
                  return (
                    <li
                      key={index}
                      className="text-lg text-center font-medium px-2 py-1 rounded-lg bg-gray-300"
                    >
                      {senator}
                    </li>
                  );
                })}
            </ol>
          </div>
          <div className="flex flex-col gap-3 flex-1">
            <div className="font-medium bg-green-600 text-white px-4 py-2 rounded-xl flex flex-col items-center justify-center gap-1">
              <h3 className="text-5xl">1</h3>
              <h4 className="text-sm text-center">LEANING TO CONVICT</h4>
            </div>
            <ol className="flex flex-col gap-2">
              {senatorsLeaningToConvict
                .sort((a, b) => a.localeCompare(b))
                .map((senator, index) => {
                  return (
                    <li
                      key={index}
                      className="text-lg text-center font-medium px-2 py-1 rounded-lg bg-gray-300"
                    >
                      {senator}
                    </li>
                  );
                })}
            </ol>
          </div>
          <div className="flex flex-col gap-2 flex-1">
            <div className="font-medium bg-gray-500 text-white px-4 py-2 rounded-xl flex flex-col items-center justify-center gap-1">
              <h3 className="text-5xl">3</h3>
              <h4 className="text-sm text-center">UNCERTAIN / SWING VOTE</h4>
            </div>
            <ol className="flex flex-col gap-2">
              {senatorsUncertain
                .sort((a, b) => a.localeCompare(b))
                .map((senator, index) => {
                  return (
                    <li
                      key={index}
                      className="text-lg text-center font-medium px-2 py-1 rounded-lg bg-gray-300"
                    >
                      {senator}
                    </li>
                  );
                })}
            </ol>
          </div>
          <div className="flex flex-col gap-3 flex-1">
            <div className="font-medium bg-red-600 text-white px-4 py-2 rounded-xl flex flex-col items-center justify-center gap-1">
              <h3 className="text-5xl">3</h3>
              <h4 className="text-sm text-center">LEANING TO ACQUIT</h4>
            </div>
            <ol className="flex flex-col gap-2">
              {senatorsLeaningToAcquit
                .sort((a, b) => a.localeCompare(b))
                .map((senator, index) => {
                  return (
                    <li
                      key={index}
                      className="text-lg text-center font-medium px-2 py-1 rounded-lg bg-gray-300"
                    >
                      {senator}
                    </li>
                  );
                })}
            </ol>
          </div>
          <div className="flex flex-col gap-2 flex-1">
            <div className="font-medium bg-red-800 text-white px-4 py-2 rounded-xl flex flex-col items-center justify-center gap-1">
              <h3 className="text-5xl">3</h3>
              <h4 className="text-sm text-center">VERY LIKELY TO ACQUIT</h4>
            </div>
            <ol className="flex flex-col gap-2">
              {senatorsMostLikelyToAcquit
                .sort((a, b) => a.localeCompare(b))
                .map((senator, index) => {
                  return (
                    <li
                      key={index}
                      className="text-lg text-center font-medium px-2 py-1 rounded-lg bg-gray-300"
                    >
                      {senator}
                    </li>
                  );
                })}
            </ol>
          </div>
        </section>
      </main>
      <section>
        <p className="text-lg text-end">
          Absent Senators:{" "}
          <span className="font-medium">
            Dela Rosa, Estrada, Legarda, Marcoleta
          </span>
        </p>
      </section>
    </div>
  );
}

export default App;
