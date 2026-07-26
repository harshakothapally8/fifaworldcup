import {
  Home,
  Users,
  GitCompare,
  Trophy,
  Table,
  Brain,
  BarChart3,
  Settings,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";


function Sidebar({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
}) {


  const links = [

    {
      name: "Dashboard",
      path: "/",
      icon: Home,
    },

    {
      name: "Players",
      path: "/players",
      icon: Users,
    },

    {
      name: "Compare",
      path: "/compare",
      icon: GitCompare,
    },

    {
      name: "Teams",
      path: "/teams-dashboard",
      icon: Trophy,
    },

    {
      name: "Standings",
      path: "/standings",
      icon: Table,
    },

    {
      name: "AI Predictor",
      path: "/predict",
      icon: Brain,
    },

    {
      name: "Analytics",
      path: "/analytics",
      icon: BarChart3,
    },

  ];



  return (

    <aside

      className={`
        fixed
        top-0
        left-0
        z-50
        h-screen
        w-72
        bg-[#07111d]
        border-r
        border-white/10
        transition-transform
        duration-300

        ${
          open
          ? "translate-x-0"
          : "-translate-x-full"
        }

      `}

    >



      <div className="
        h-24
        flex
        items-center
        justify-between
        px-6
        border-b
        border-white/10
      ">


        <h1 className="
          text-3xl
          font-black
          text-yellow-400
        ">
          ⚽ FINAL WHISTLE
        </h1>



        {/* CLOSE BUTTON */}

        <button

          onClick={() => setOpen(false)}

          className="
            text-white
            hover:text-yellow-400
            transition
          "

        >

          <X size={28}/>

        </button>


      </div>





      <nav className="
        px-5
        py-8
        space-y-3
      ">


        {
          links.map((link)=>{


            const Icon = link.icon;


            return (

              <NavLink

                key={link.name}

                to={link.path}

                className={({isActive}) =>

                  `
                  flex
                  items-center
                  gap-4
                  px-4
                  py-3
                  rounded-xl
                  font-bold
                  transition

                  ${
                    isActive
                    ?
                    "bg-yellow-400 text-black"
                    :
                    "text-gray-300 hover:bg-white/10"
                  }

                  `
                }

              >

                <Icon size={22}/>

                {link.name}


              </NavLink>

            );


          })
        }


      </nav>





      <div className="
        absolute
        bottom-6
        left-6
      ">


        <div className="
          flex
          items-center
          gap-3
          text-gray-400
        ">

          <Settings size={22}/>

          Settings

        </div>


      </div>



    </aside>

  );

}


export default Sidebar;