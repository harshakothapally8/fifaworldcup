import argentina from "../../assets/images/teams/argentina.png";
import croatia from "../../assets/images/teams/croatia.png";
import france from "../../assets/images/teams/france.png";


function TeamAnalytics() {


  const teams = [
    {
      name: "Argentina",
      logo: argentina,
      wins: 7,
      goals: 15,
      possession: 54,
      shots: 88,
    },

    {
      name: "France",
      logo: france,
      wins: 6,
      goals: 16,
      possession: 52,
      shots: 76,
    },

    {
      name: "Croatia",
      logo: croatia,
      wins: 5,
      goals: 8,
      possession: 49,
      shots: 61,
    },
  ];



  return (

    <div className="
      bg-white/5
      border
      border-white/10
      rounded-3xl
      p-8
    ">


      <h2 className="
        text-3xl
        text-white
        font-black
        mb-8
      ">
        Team Performance
      </h2>




      <div className="space-y-5">


        {teams.map((team)=>(


          <div
            key={team.name}
            className="
              bg-[#101d2d]
              rounded-2xl
              p-6
            "
          >


            <div className="
              flex
              items-center
              justify-between
              mb-5
            ">


              <div className="
                flex
                items-center
                gap-4
              ">


                <img
                  src={team.logo}
                  alt={team.name}
                  className="
                    w-12
                    h-12
                    object-contain
                  "
                />


                <h3 className="
                  text-white
                  font-black
                  text-xl
                ">
                  {team.name}
                </h3>


              </div>



              <span className="
                text-yellow-400
                font-black
              ">
                {team.wins} Wins
              </span>


            </div>





            <div className="
              grid
              grid-cols-3
              gap-3
              mb-6
            ">


              <StatBox
                title="Goals"
                value={team.goals}
              />


              <StatBox
                title="Shots"
                value={team.shots}
              />


              <StatBox
                title="Possession"
                value={`${team.possession}%`}
              />


            </div>






            <div>


              <div className="
                flex
                justify-between
                text-gray-400
                mb-2
              ">

                <span>
                  Performance
                </span>


                <span className="
                  text-yellow-400
                ">
                  {team.possession}%
                </span>


              </div>





              <div className="
                h-3
                bg-[#1b2a3d]
                rounded-full
                overflow-hidden
              ">


                <div
                  className="
                    h-full
                    bg-yellow-400
                    rounded-full
                  "
                  style={{
                    width:`${team.possession}%`
                  }}
                />


              </div>



            </div>



          </div>


        ))}



      </div>


    </div>

  );

}





function StatBox({
  title,
  value,
}:{
  title:string;
  value:string | number;
}) {


  return (

    <div className="
      bg-white/5
      rounded-xl
      p-3
      text-center
    ">

      <p className="
        text-gray-400
        text-sm
      ">
        {title}
      </p>


      <p className="
        text-white
        font-black
        text-xl
      ">
        {value}
      </p>


    </div>

  );

}


export default TeamAnalytics;