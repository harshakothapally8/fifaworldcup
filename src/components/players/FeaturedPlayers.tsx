import { useNavigate } from "react-router-dom";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import { players } from "../../data/players";


function FeaturedPlayers() {

  const navigate = useNavigate();


  return (
    <section className="bg-[#07111d] py-24">

      <Container>


        <SectionTitle
          title="Featured Players"
          subtitle="Meet the biggest stars of the FIFA World Cup 2022."
        />



        <div className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
        ">


          {players.map((player) => (

            <div
              key={player.id}
              className="
                group
                bg-white/5
                border
                border-white/10
                rounded-3xl
                p-8
                min-h-[560px]
                flex
                flex-col
                backdrop-blur-xl
                hover:border-yellow-400
                hover:-translate-y-3
                transition-all
                duration-300
              "
            >


              <img
                src={player.image}
                alt={player.name}
                className="
                  w-40
                  h-40
                  rounded-full
                  object-cover
                  mx-auto
                  border-4
                  border-yellow-400
                  group-hover:scale-105
                  transition
                "
              />



              <h3 className="
                text-3xl
                text-white
                font-black
                text-center
                mt-8
              ">
                {player.name}
              </h3>



              <p className="
                text-yellow-400
                text-center
                mt-2
                font-semibold
              ">
                {player.country}
              </p>




              <div className="
                mt-8
                grid
                grid-cols-3
                gap-3
              ">


                <div className="bg-[#101d2d] rounded-2xl p-4 text-center">
                  <p className="text-gray-400 text-sm">
                    Goals
                  </p>
                  <h4 className="text-yellow-400 text-2xl font-black">
                    {player.goals}
                  </h4>
                </div>



                <div className="bg-[#101d2d] rounded-2xl p-4 text-center">
                  <p className="text-gray-400 text-sm">
                    Assists
                  </p>
                  <h4 className="text-yellow-400 text-2xl font-black">
                    {player.assists}
                  </h4>
                </div>



                <div className="bg-[#101d2d] rounded-2xl p-4 text-center">
                  <p className="text-gray-400 text-sm">
                    Rating
                  </p>
                  <h4 className="text-green-400 text-2xl font-black">
                    {player.rating}
                  </h4>
                </div>


              </div>




              <button
                onClick={() => navigate(`/player/${player.id}`)}
                className="
                  mt-auto
                  pt-8
                  w-full
                  bg-yellow-400
                  hover:bg-yellow-300
                  text-black
                  py-4
                  rounded-xl
                  font-black
                  transition
                "
              >
                View Profile →
              </button>


            </div>

          ))}


        </div>


      </Container>

    </section>
  );
}


export default FeaturedPlayers;