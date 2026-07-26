import {
  Trophy,
  Star,
} from "lucide-react";

import { players } from "../../data/players";

import mbappe from "../../assets/images/players/mbappe.jpg";
import messi from "../../assets/images/players/messi.jpg";
import modric from "../../assets/images/players/modric.jpg";


const images: Record<string,string> = {
  "Kylian Mbappé": mbappe,
  "Lionel Messi": messi,
  "Luka Modric": modric,
};



function TopPerformers() {


  const topPlayers = [...players]
    .sort((a, b) => b.goals - a.goals)
    .slice(0, 5);



  return (

    <div className="
      bg-white/5
      border
      border-white/10
      rounded-3xl
      p-8
      h-full
    ">


      <div className="
        flex
        justify-between
        items-center
        mb-8
      ">

        <h2 className="
          text-3xl
          font-black
          text-white
        ">
          Top Players
        </h2>


        <Trophy
          size={30}
          className="text-yellow-400"
        />

      </div>




      <div className="space-y-5">


        {topPlayers.map((player,index)=>(


          <div
            key={player.id}
            className="
              bg-[#101d2d]
              rounded-2xl
              p-5
              flex
              items-center
              justify-between
              border
              border-transparent
              hover:border-yellow-400
              transition
            "
          >


            <div className="
              flex
              items-center
              gap-4
            ">


              <div className={`
                w-10
                h-10
                rounded-full
                flex
                items-center
                justify-center
                font-black

                ${
                  index === 0
                  ? "bg-yellow-400 text-black"
                  :
                  index === 1
                  ? "bg-gray-300 text-black"
                  :
                  index === 2
                  ? "bg-orange-400 text-black"
                  :
                  "bg-white/10 text-white"
                }

              `}>
                {index + 1}
              </div>




              <img
                src={
                  images[player.name] ||
                  player.image
                }
                alt={player.name}
                className="
                  w-14
                  h-14
                  rounded-full
                  object-cover
                  border-2
                  border-yellow-400/50
                "
              />





              <div>

                <h3 className="
                  text-white
                  font-black
                  text-lg
                ">
                  {player.name}
                </h3>


                <p className="
                  text-gray-400
                  text-sm
                ">
                  {player.country}
                </p>


              </div>


            </div>





            <div className="
              text-right
            ">


              <div className="
                flex
                items-center
                justify-end
                gap-2
              ">

                <Star
                  size={16}
                  fill="currentColor"
                  className="text-yellow-400"
                />


                <span className="
                  text-yellow-400
                  font-black
                ">
                  {player.rating}
                </span>

              </div>




              <p className="
                text-gray-300
                text-sm
                mt-2
              ">
                {player.goals} Goals
              </p>


            </div>



          </div>


        ))}


      </div>


    </div>

  );

}


export default TopPerformers;