import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";


function TopScorers() {

  const scorers = [
    {
      rank: 1,
      name: "Kylian Mbappé",
      team: "France 🇫🇷",
      goals: 8,
    },
    {
      rank: 2,
      name: "Lionel Messi",
      team: "Argentina 🇦🇷",
      goals: 7,
    },
    {
      rank: 3,
      name: "Julián Álvarez",
      team: "Argentina 🇦🇷",
      goals: 4,
    },
    {
      rank: 4,
      name: "Olivier Giroud",
      team: "France 🇫🇷",
      goals: 4,
    },
    {
      rank: 5,
      name: "Richarlison",
      team: "Brazil 🇧🇷",
      goals: 3,
    },
  ];


  return (
    <section className="bg-[#07111d] py-24">

      <Container>

        <SectionTitle
          title="Top Goal Scorers"
          subtitle="Golden Boot race at the FIFA World Cup 2022"
        />


        <div className="
          bg-white/5
          border
          border-white/10
          backdrop-blur-xl
          rounded-3xl
          overflow-hidden
        ">


          <div className="overflow-x-auto">

            <table className="w-full min-w-[700px]">


              <thead>

                <tr className="bg-yellow-400 text-black">

                  <th className="py-6">
                    Rank
                  </th>

                  <th>
                    Player
                  </th>

                  <th>
                    Team
                  </th>

                  <th>
                    Goals
                  </th>

                </tr>

              </thead>



              <tbody>

                {scorers.map((player) => (

                  <tr
                    key={player.rank}
                    className="
                    border-b
                    border-white/10
                    hover:bg-white/5
                    transition
                    "
                  >

                    <td className="py-6 text-center">

                      <span
                        className={`
                        inline-flex
                        items-center
                        justify-center
                        w-12
                        h-12
                        rounded-full
                        font-black

                        ${
                          player.rank === 1
                          ? "bg-yellow-400 text-black"
                          : player.rank === 2
                          ? "bg-gray-300 text-black"
                          : player.rank === 3
                          ? "bg-orange-400 text-black"
                          : "bg-white/10 text-white"
                        }
                        `}
                      >
                        {player.rank}
                      </span>

                    </td>


                    <td className="text-center text-white font-black text-xl">
                      {player.name}
                    </td>


                    <td className="text-center text-gray-300 text-lg">
                      {player.team}
                    </td>


                    <td className="text-center text-yellow-400 font-black text-3xl">
                      {player.goals}
                    </td>


                  </tr>

                ))}

              </tbody>


            </table>

          </div>


        </div>


      </Container>

    </section>
  );
}


export default TopScorers;