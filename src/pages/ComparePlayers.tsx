import { useState } from "react";
import { players } from "../data/players";
import { playerStats } from "../data/playerStats";

import Container from "../components/common/Container";
import PerformanceChart from "../components/charts/PerformanceChart";


function ComparePlayers() {

  const [leftPlayerId, setLeftPlayerId] = useState(1);
  const [rightPlayerId, setRightPlayerId] = useState(2);


  const leftPlayer =
    players.find((p) => p.id === leftPlayerId)!;


  const rightPlayer =
    players.find((p) => p.id === rightPlayerId)!;


  const leftRadar =
    playerStats[leftPlayer.id as keyof typeof playerStats];


  const rightRadar =
    playerStats[rightPlayer.id as keyof typeof playerStats];



  return (

    <div className="min-h-screen bg-[#08111c] pt-32 pb-20">


      <Container>


        <h1 className="
          text-5xl
          md:text-6xl
          font-black
          text-white
          text-center
          mb-14
        ">
          Player Comparison
        </h1>





        <div className="
          grid
          lg:grid-cols-2
          gap-10
        ">



          <PlayerCard
            player={leftPlayer}
            value={leftPlayerId}
            setValue={setLeftPlayerId}
            radar={leftRadar}
          />



          <PlayerCard
            player={rightPlayer}
            value={rightPlayerId}
            setValue={setRightPlayerId}
            radar={rightRadar}
          />



        </div>





        <div className="
          bg-white/5
          border
          border-white/10
          rounded-3xl
          p-8
          md:p-10
          mt-14
        ">


          <h2 className="
            text-white
            text-3xl
            font-black
            mb-8
          ">
            Statistics Comparison
          </h2>




          <div className="overflow-x-auto">

            <table className="w-full min-w-[600px] text-white">


              <thead>

                <tr className="text-yellow-400 text-lg">

                  <th className="py-5">
                    {leftPlayer.name}
                  </th>

                  <th>
                    Stat
                  </th>

                  <th>
                    {rightPlayer.name}
                  </th>

                </tr>

              </thead>



              <tbody>


                <StatRow
                  title="Goals"
                  left={leftPlayer.goals}
                  right={rightPlayer.goals}
                />


                <StatRow
                  title="Assists"
                  left={leftPlayer.assists}
                  right={rightPlayer.assists}
                />


                <StatRow
                  title="Rating"
                  left={leftPlayer.rating}
                  right={rightPlayer.rating}
                />


                <StatRow
                  title="Shots"
                  left={leftPlayer.shots}
                  right={rightPlayer.shots}
                />


                <StatRow
                  title="Pass Accuracy"
                  left={`${leftPlayer.passAccuracy}%`}
                  right={`${rightPlayer.passAccuracy}%`}
                />


              </tbody>


            </table>

          </div>


        </div>


      </Container>


    </div>

  );
}





function PlayerCard({
  player,
  value,
  setValue,
  radar,
}: any) {

  return (

    <div className="
      bg-white/5
      border
      border-white/10
      rounded-3xl
      p-8
      hover:border-yellow-400
      transition
    ">


      <select
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="
          w-full
          bg-[#101d2d]
          text-white
          rounded-xl
          p-4
          mb-8
          outline-none
        "
      >

        {players.map((item) => (

          <option
            key={item.id}
            value={item.id}
          >
            {item.name}
          </option>

        ))}

      </select>




      <img
        src={player.image}
        alt={player.name}
        className="
          w-52
          h-52
          rounded-full
          mx-auto
          object-cover
          border-4
          border-yellow-400
        "
      />



      <h2 className="
        text-white
        text-3xl
        font-black
        text-center
        mt-6
      ">
        {player.name}
      </h2>



      <p className="
        text-yellow-400
        text-center
        mt-2
        font-bold
      ">
        {player.country}
      </p>




      <div className="mt-8">

        <PerformanceChart data={radar} />

      </div>


    </div>

  );
}





type StatRowProps = {
  title: string;
  left: string | number;
  right: string | number;
};



function StatRow({
  title,
  left,
  right,
}: StatRowProps) {


  return (

    <tr className="border-t border-white/10">


      <td className="py-6 text-center text-xl font-bold">
        {left}
      </td>


      <td className="text-center text-gray-400">
        {title}
      </td>


      <td className="py-6 text-center text-xl font-bold">
        {right}
      </td>


    </tr>

  );

}


export default ComparePlayers;