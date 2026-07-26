import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  Users,
  GitCompare,
  Trophy,
  Brain,
  Table,
  Menu,
  X,
} from "lucide-react";


function Navbar() {

  const [open, setOpen] = useState(false);


  const links = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "Players",
      path: "/player/1",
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
  ];



  return (

    <nav className="
      fixed
      top-0
      left-0
      w-full
      z-50
      bg-[#08111c]/90
      backdrop-blur-xl
      border-b
      border-white/10
    ">


      <div className="
        max-w-7xl
        mx-auto
        px-6
        lg:px-8
        py-5
        flex
        justify-between
        items-center
      ">


        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          className="
            text-yellow-400
            text-2xl
            md:text-3xl
            font-black
            tracking-wide
          "
        >
          ⚽ FINAL WHISTLE
        </NavLink>





        {/* Desktop Menu */}

        <div className="
          hidden
          lg:flex
          items-center
          gap-7
        ">


          {links.map((link) => {

            const Icon = link.icon;


            return (

              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>

                  `
                  flex
                  items-center
                  gap-2
                  px-3
                  py-2
                  rounded-xl
                  font-semibold
                  transition-all

                  ${
                    isActive
                    ? "text-yellow-400 bg-yellow-400/10"
                    : "text-gray-300 hover:text-yellow-400 hover:bg-white/5"
                  }

                  `
                }
              >


                <Icon size={18}/>

                {link.name}


              </NavLink>

            );

          })}


        </div>






        {/* Mobile Button */}

        <button
          className="
            lg:hidden
            text-white
            hover:text-yellow-400
            transition
          "
          onClick={() => setOpen(!open)}
        >

          {open ? (
            <X size={32}/>
          ) : (
            <Menu size={32}/>
          )}

        </button>


      </div>







      {/* Mobile Menu */}

      {open && (

        <div className="
          lg:hidden
          bg-[#08111c]
          border-t
          border-white/10
          px-6
          py-6
          space-y-3
        ">


          {links.map((link)=>{

            const Icon = link.icon;


            return (

              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}

                className={({isActive}) =>

                  `
                  flex
                  items-center
                  gap-4
                  px-4
                  py-3
                  rounded-xl
                  font-semibold
                  transition

                  ${
                    isActive
                    ? "text-yellow-400 bg-yellow-400/10"
                    : "text-gray-300 hover:bg-white/5"
                  }

                  `
                }
              >


                <Icon size={22}/>

                {link.name}


              </NavLink>

            );

          })}


        </div>

      )}



    </nav>

  );
}


export default Navbar;