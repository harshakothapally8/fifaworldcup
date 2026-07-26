import { useParams } from "react-router-dom";
import { players } from "../data/players";
import { playerStats } from "../data/playerStats";
import { recentMatches } from "../data/recentMatches";
import { achievements } from "../data/achievements";
import { heatmapData } from "../data/heatmapData";

import Container from "../components/common/Container";

import PerformanceChart from "../components/charts/PerformanceChart";
import PerformanceBars from "../components/charts/PerformanceBars";
import RecentMatches from "../components/players/RecentMatches";
import Achievements from "../components/players/Achievements";
import HeatMap from "../components/players/HeatMap";


type StatCardProps = {
  title: string;
  value: string | number;
};


function StatCard({
  title,
  value,
}: StatCardProps) {

  return (
    <div
      className="
        bg-[#101d2d]
        rounded-3xl
        border
        border-white/10
        p-6
        text-center
        hover:border-yellow-400
        hover:-translate-y-2
        transition-all
        duration-300
      "
    >

      <p className="text-gray-400 mb-3">
        {title}
      </p>

      <h2 className="
        text-4xl
        font-black
        text-white
      ">
        {value}
      </h2>

    </div>
  );
}



function PlayerProfile() {

  const { id } = useParams();


  const player = players.find(
    (p) => p.id === Number(id)
  );


  if (!player) {

    return (
      <div className="min-h-screen bg-[#08111c] flex items-center justify-center">

        <h1 className="text-white text-5xl font-black">
          Player Not Found
        </h1>

      </div>
    );

  }



  const radarData =
    playerStats[player.id as keyof typeof playerStats];


  const matches =
    recentMatches[player.id as keyof typeof recentMatches];


  const trophies =
    achievements[player.id as keyof typeof achievements];


  const heatPoints =
    heatmapData[player.id as keyof typeof heatmapData];



  return (

    <div className="min-h-screen bg-[#08111c] pt-32 pb-20">


      <Container>


        {/* Player Header */}

        <div
          className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-10
            flex
            flex-col
            lg:flex-row
            gap-10
            items-center
          "
        >


          <img
            src={player.image}
            alt={player.name}
            className="
              w-64
              h-64
              rounded-3xl
              object-cover
              border-4
              border-yellow-400
            "
          />



          <div>

            <h1 className="
              text-5xl
              md:text-6xl
              font-black
              text-white
            ">
              {player.name}
            </h1>


            <p className="
              text-yellow-400
              text-2xl
              font-bold
              mt-4
            ">
              {player.country}
            </p>


            <div className="mt-5 space-y-2">

              <p className="text-gray-300">
                Position: {player.position}
              </p>

              <p className="text-gray-400">
                Club: {player.club}
              </p>

              <p className="text-gray-400">
                Age: {player.age}
              </p>

            </div>


          </div>


        </div>





        {/* Stats */}

        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
          mt-10
        ">


          <StatCard title="Goals" value={player.goals} />

          <StatCard title="Assists" value={player.assists} />

          <StatCard title="Rating" value={player.rating} />

          <StatCard title="Shots" value={player.shots} />

          <StatCard
            title="Pass Accuracy"
            value={`${player.passAccuracy}%`}
          />

          <StatCard
            title="Minutes Played"
            value={player.minutes}
          />


        </div>





        <div className="mt-12 space-y-12">


          <PerformanceChart
            data={radarData}
          />



          <PerformanceBars
            goals={player.goals}
            assists={player.assists}
            rating={player.rating}
            shots={player.shots}
            passAccuracy={player.passAccuracy}
          />



          <HeatMap
            points={heatPoints}
          />



          <RecentMatches
            matches={matches}
          />



          <Achievements
            items={trophies}
          />


        </div>


      </Container>


    </div>

  );
}


export default PlayerProfile;