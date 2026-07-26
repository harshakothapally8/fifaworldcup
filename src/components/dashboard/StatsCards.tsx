import {
  Trophy,
  Users,
  Goal,
  UserRound,
} from "lucide-react";


function StatsCards() {


  const stats = [
    {
      title: "Total Matches",
      value: "64",
      subtitle: "View all matches",
      icon: Trophy,
    },
    {
      title: "Total Goals",
      value: "172",
      subtitle: "2.69 per match",
      icon: Goal,
    },
    {
      title: "Total Players",
      value: "831",
      subtitle: "From 32 teams",
      icon: Users,
    },
    {
      title: "Top Scorer",
      value: "Mbappé",
      subtitle: "8 Goals",
      icon: UserRound,
    },
  ];



  return (

    <div className="
      grid
      grid-cols-1
      sm:grid-cols-2
      xl:grid-cols-4
      gap-6
    ">


      {stats.map((item) => {

        const Icon = item.icon;


        return (

          <div
            key={item.title}
            className="
              bg-white/5
              border
              border-white/10
              rounded-2xl
              p-6
              hover:border-yellow-400
              hover:bg-white/10
              transition-all
              duration-300
            "
          >


            <div className="
              flex
              items-center
              justify-between
            ">


              <div className="
                w-12
                h-12
                rounded-xl
                bg-yellow-400/10
                flex
                items-center
                justify-center
              ">

                <Icon
                  size={24}
                  className="text-yellow-400"
                />

              </div>


            </div>



            <h2 className="
              text-4xl
              font-black
              text-white
              mt-6
            ">
              {item.value}
            </h2>



            <p className="
              text-gray-300
              mt-2
              font-semibold
            ">
              {item.title}
            </p>



            <p className="
              text-gray-500
              text-sm
              mt-2
            ">
              {item.subtitle}
            </p>


          </div>

        );

      })}


    </div>

  );

}


export default StatsCards;