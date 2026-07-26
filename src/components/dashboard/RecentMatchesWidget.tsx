import {
  CalendarDays,
  MapPin,
} from "lucide-react";


function RecentMatchesWidget() {


  const matches = [
    {
      team1: "Argentina 🇦🇷",
      team2: "France 🇫🇷",
      score: "3 - 3",
      stage: "Final",
      venue: "Lusail Stadium",
    },
    {
      team1: "Argentina 🇦🇷",
      team2: "Croatia 🇭🇷",
      score: "3 - 0",
      stage: "Semi Final",
      venue: "Lusail Stadium",
    },
    {
      team1: "France 🇫🇷",
      team2: "Morocco 🇲🇦",
      score: "2 - 0",
      stage: "Semi Final",
      venue: "Al Bayt Stadium",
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


      <div className="
        flex
        justify-between
        items-center
        mb-8
      ">


        <h2 className="
          text-3xl
          text-white
          font-black
        ">
          Recent Matches
        </h2>


        <CalendarDays
          className="text-yellow-400"
          size={28}
        />


      </div>





      <div className="
        grid
        md:grid-cols-3
        gap-6
      ">


        {matches.map((match)=>(

          <div
            key={match.score}
            className="
              bg-[#101d2d]
              rounded-2xl
              p-6
              hover:border-yellow-400
              border
              border-transparent
              transition
            "
          >


            <p className="
              text-yellow-400
              font-bold
              text-sm
            ">
              {match.stage}
            </p>




            <h3 className="
              text-white
              font-bold
              text-lg
              mt-4
            ">
              {match.team1}
            </h3>


            <div className="
              text-yellow-400
              text-4xl
              font-black
              my-4
            ">
              {match.score}
            </div>



            <h3 className="
              text-white
              font-bold
            ">
              {match.team2}
            </h3>





            <div className="
              flex
              items-center
              gap-2
              text-gray-400
              mt-5
              text-sm
            ">

              <MapPin size={15}/>

              {match.venue}

            </div>


          </div>

        ))}


      </div>


    </div>

  );

}


export default RecentMatchesWidget;