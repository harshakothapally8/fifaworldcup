import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";


function FeaturedTeams() {

  const teams = [
    {
      name: "Argentina",
      flag: "🇦🇷",
      status: "Champions",
      wins: 7,
      goals: 15,
    },
    {
      name: "France",
      flag: "🇫🇷",
      status: "Runners-up",
      wins: 6,
      goals: 16,
    },
    {
      name: "Croatia",
      flag: "🇭🇷",
      status: "3rd Place",
      wins: 5,
      goals: 8,
    },
  ];


  return (
    <section className="bg-[#09131f] py-24">

      <Container>


        <SectionTitle
          title="Featured Teams"
          subtitle="Explore the tournament's best performing national teams."
        />



        <div className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
        ">


          {teams.map((team) => (

            <div
              key={team.name}
              className="
                group
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-8
                min-h-[560px]
                flex
                flex-col
                hover:border-yellow-400
                hover:-translate-y-3
                transition-all
                duration-300
              "
            >


              <div className="flex justify-between items-start">


                <div>

                  <h3 className="
                    text-3xl
                    font-black
                    text-white
                  ">
                    {team.flag} {team.name}
                  </h3>


                  <p className="
                    text-yellow-400
                    mt-3
                    font-bold
                  ">
                    {team.status}
                  </p>

                </div>



                <div className="
                  w-16
                  h-16
                  rounded-full
                  bg-yellow-400
                  flex
                  items-center
                  justify-center
                  text-3xl
                ">
                  🏆
                </div>


              </div>




              <div className="
                grid
                grid-cols-2
                gap-5
                mt-10
              ">


                <div className="
                  bg-[#101d2d]
                  rounded-2xl
                  p-5
                  text-center
                ">

                  <p className="text-gray-400">
                    Wins
                  </p>

                  <h2 className="
                    text-4xl
                    text-yellow-400
                    font-black
                    mt-2
                  ">
                    {team.wins}
                  </h2>

                </div>



                <div className="
                  bg-[#101d2d]
                  rounded-2xl
                  p-5
                  text-center
                ">

                  <p className="text-gray-400">
                    Goals
                  </p>

                  <h2 className="
                    text-4xl
                    text-green-400
                    font-black
                    mt-2
                  ">
                    {team.goals}
                  </h2>

                </div>


              </div>





              <div className="mt-8">

                <div className="flex justify-between text-gray-300 mb-3">

                  <span>
                    Tournament Performance
                  </span>

                  <span className="text-yellow-400 font-bold">
                    {team.wins * 14}%
                  </span>

                </div>


                <div className="w-full h-3 bg-[#162334] rounded-full overflow-hidden">

                  <div
                    className="h-full bg-yellow-400 rounded-full"
                    style={{
                      width: `${team.wins * 14}%`,
                    }}
                  />

                </div>

              </div>





              <div className="mt-6">

                <div className="flex justify-between text-gray-300 mb-3">

                  <span>
                    Goal Threat
                  </span>

                  <span className="text-green-400 font-bold">
                    {team.goals * 6}%
                  </span>

                </div>


                <div className="w-full h-3 bg-[#162334] rounded-full overflow-hidden">

                  <div
                    className="h-full bg-green-400 rounded-full"
                    style={{
                      width: `${team.goals * 6}%`,
                    }}
                  />

                </div>

              </div>




              <button
                className="
                  mt-auto
                  pt-10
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
                View Team →
              </button>


            </div>

          ))}


        </div>


      </Container>


    </section>
  );
}


export default FeaturedTeams;