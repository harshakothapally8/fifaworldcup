import Container from "../components/common/Container";


function Standings() {


  const teams = [
    {
      position: 1,
      team: "Argentina 🇦🇷",
      played: 7,
      wins: 6,
      draws: 0,
      losses: 1,
      points: 18,
    },
    {
      position: 2,
      team: "France 🇫🇷",
      played: 7,
      wins: 5,
      draws: 1,
      losses: 1,
      points: 16,
    },
    {
      position: 3,
      team: "Croatia 🇭🇷",
      played: 7,
      wins: 4,
      draws: 2,
      losses: 1,
      points: 14,
    },
    {
      position: 4,
      team: "Brazil 🇧🇷",
      played: 5,
      wins: 3,
      draws: 1,
      losses: 1,
      points: 10,
    },
  ];



  return (

    <div className="min-h-screen bg-[#08111c] pt-32 pb-20">


      <Container>


        <div className="text-center mb-14">


          <h1 className="
            text-5xl
            md:text-6xl
            font-black
            text-white
          ">
            Tournament Standings
          </h1>


          <p className="
            text-gray-400
            mt-4
            text-lg
          ">
            FIFA World Cup 2022 team rankings.
          </p>


        </div>





        <div className="
          bg-white/5
          border
          border-white/10
          rounded-3xl
          overflow-hidden
        ">


          <div className="overflow-x-auto">


            <table className="
              w-full
              min-w-[700px]
              text-white
            ">


              <thead>

                <tr className="
                  bg-yellow-400
                  text-black
                ">

                  <th className="py-5">
                    #
                  </th>

                  <th>
                    Team
                  </th>

                  <th>
                    Played
                  </th>

                  <th>
                    Wins
                  </th>

                  <th>
                    Draws
                  </th>

                  <th>
                    Losses
                  </th>

                  <th>
                    Points
                  </th>

                </tr>

              </thead>



              <tbody>


                {teams.map((team) => (

                  <tr
                    key={team.position}
                    className="
                      border-b
                      border-white/10
                      hover:bg-white/5
                      transition
                    "
                  >


                    <td className="
                      py-6
                      text-center
                      text-yellow-400
                      font-black
                      text-xl
                    ">
                      {team.position}
                    </td>



                    <td className="
                      text-center
                      font-bold
                      text-xl
                    ">
                      {team.team}
                    </td>



                    <td className="text-center">
                      {team.played}
                    </td>


                    <td className="text-center">
                      {team.wins}
                    </td>


                    <td className="text-center">
                      {team.draws}
                    </td>


                    <td className="text-center">
                      {team.losses}
                    </td>


                    <td className="
                      text-center
                      text-yellow-400
                      font-black
                      text-2xl
                    ">
                      {team.points}
                    </td>


                  </tr>

                ))}


              </tbody>


            </table>


          </div>


        </div>


      </Container>


    </div>

  );
}


export default Standings;