import {
  Search,
  Bell,
  Menu,
} from "lucide-react";


function Topbar({
  setMobileOpen,
}: {
  setMobileOpen:(value:boolean)=>void;
}) {


  return (

    <header className="
      h-20
      flex
      items-center
      justify-between
      px-4
      sm:px-6
      lg:px-10
      bg-[#07111d]/90
      backdrop-blur-xl
      border-b
      border-white/10
      sticky
      top-0
      z-30
    ">


      {/* Mobile Menu */}

      <button

        onClick={() => setMobileOpen(true)}

        className="
          lg:hidden
          text-white
          mr-4
        "
      >

        <Menu size={28}/>

      </button>





      {/* Search */}

      <div className="
        flex
        items-center
        gap-3
        bg-white/5
        border
        border-white/10
        rounded-xl
        px-4
        py-3
        w-full
        max-w-md
      ">


        <Search
          size={20}
          className="text-gray-400"
        />


        <input

          placeholder="Search players, teams..."

          className="
            bg-transparent
            outline-none
            text-white
            w-full
            placeholder:text-gray-500
          "

        />


      </div>







      {/* Right Side */}

      <div className="
        flex
        items-center
        gap-5
        ml-4
      ">


        <button>

          <Bell
            size={22}
            className="
              text-gray-300
              hover:text-yellow-400
              transition
            "
          />

        </button>





        <div className="
          flex
          items-center
          gap-3
        ">


          <div className="
            w-11
            h-11
            rounded-full
            bg-yellow-400
            flex
            items-center
            justify-center
            text-black
            font-black
          ">
            H
          </div>



          <div className="
            hidden
            md:block
          ">


            <p className="
              text-white
              font-bold
            ">
              Harsha
            </p>


            <p className="
              text-gray-400
              text-sm
            ">
              Football Analyst
            </p>


          </div>


        </div>


      </div>


    </header>

  );

}


export default Topbar;