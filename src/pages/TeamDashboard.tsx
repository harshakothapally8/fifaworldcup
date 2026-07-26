import { teamStats } from "../data/teamStats";
import Container from "../components/common/Container";


function ProgressBar({
  value,
}: {
  value: number;
}) {
  return (
    <div className="w-full bg-[#162334] rounded-full h-3 overflow-hidden">

      <div
        className="bg-yellow-400 h-full rounded-full transition-all duration-1000"
        style={{
          width: `${Math.min(value, 100)}%`,
        }}
      />

    </div>
  );
}



function TeamDashboard() {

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
            Team Analytics
          </h1>


          <p className="
            text-gray-400
            mt-4
            text-lg
          ">
            Deep performance insights from the world's top teams.
          </p>


        </div>





        <div className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
        ">



          {teamStats.map((team) => (


            <div
              key={team.id}
              className="
                bg-white/5
                border
                border-white/10
                rounded-3xl
                p-8
                backdrop-blur-xl
                hover:border-yellow-400
                hover:-translate-y-3
                transition-all
                duration-300
              "
            >



              <div className="flex flex-col items-center">


                <img
                  src={team.logo}
                  alt={team.name}
                  className="
                    w-28
                    h-28
                    object-contain
                  "
                />



                <h2 className="
                  text-3xl
                  text-white
                  font-black
                  mt-6
                ">
                  {team.name}
                </h2>


              </div>






              <div className="space-y-7 mt-10">


                <Stat
                  title="Possession"
                  value={`${team.possession}%`}
                  percent={team.possession}
                />


                <Stat
                  title="Pass Accuracy"
                  value={`${team.passAccuracy}%`}
                  percent={team.passAccuracy}
                />


                <Stat
                  title="Expected Goals"
                  value={team.xG}
                  percent={team.xG * 30}
                />


                <Stat
                  title="Shots"
                  value={team.shots}
                  percent={team.shots * 5}
                />


                <Stat
                  title="Clean Sheets"
                  value={team.cleanSheets}
                  percent={team.cleanSheets * 5}
                />


              </div>





              <div className="
                grid
                grid-cols-3
                gap-3
                mt-10
              ">


                <ResultCard
                  title="Wins"
                  value={team.wins}
                />


                <ResultCard
                  title="Draws"
                  value={team.draws}
                />


                <ResultCard
                  title="Losses"
                  value={team.losses}
                />


              </div>



            </div>


          ))}


        </div>


      </Container>


    </div>

  );
}






function Stat({
  title,
  value,
  percent,
}: {
  title: string;
  value: string | number;
  percent: number;
}) {


  return (

    <div>


      <div className="flex justify-between mb-3">


        <span className="text-gray-300">
          {title}
        </span>


        <span className="text-yellow-400 font-black">
          {value}
        </span>


      </div>



      <ProgressBar value={percent} />


    </div>

  );
}






function ResultCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {


  return (

    <div className="
      bg-[#101d2d]
      rounded-2xl
      p-4
      text-center
    ">


      <p className="text-gray-400 text-sm">
        {title}
      </p>


      <h2 className="
        text-3xl
        text-white
        font-black
        mt-2
      ">
        {value}
      </h2>


    </div>

  );

}



export default TeamDashboard;