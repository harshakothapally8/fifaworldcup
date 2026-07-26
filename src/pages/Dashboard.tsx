import Hero from "../components/hero/Hero";

import StatsCards from "../components/dashboard/StatsCards";
import TopPerformers from "../components/dashboard/TopPerformers";
import GoalsChart from "../components/dashboard/GoalsChart";
import TournamentBracket from "../components/dashboard/TournamentBracket";
import TeamAnalytics from "../components/dashboard/TeamAnalytics";
import PossessionChart from "../components/dashboard/PossessionChart";
import RecentMatchesWidget from "../components/dashboard/RecentMatchesWidget";


function Dashboard() {

  return (

    <div className="
      w-full
      space-y-8
    ">


      <Hero />


      <StatsCards />



      <div className="
        grid
        grid-cols-12
        gap-8
        w-full
      ">


        <div className="
          col-span-12
          xl:col-span-4
        ">

          <TopPerformers />

        </div>



        <div className="
          col-span-12
          xl:col-span-8
        ">

          <GoalsChart />

        </div>


      </div>




      <TournamentBracket />





      <div className="
        grid
        grid-cols-12
        gap-8
      ">


        <div className="
          col-span-12
          xl:col-span-6
        ">

          <TeamAnalytics />

        </div>



        <div className="
          col-span-12
          xl:col-span-6
        ">

          <PossessionChart />

        </div>


      </div>





      <RecentMatchesWidget />


    </div>

  );

}


export default Dashboard;