import { useState } from "react";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import PageTransition from "../common/PageTransition";


function Layout({
  children,
}: {
  children: React.ReactNode;
}) {


  const [sidebarOpen,setSidebarOpen] = useState(true);



  return (

    <div className="min-h-screen bg-[#07111d]">


      <Sidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />



      <div
        className={`
          transition-all duration-300

          ${
            sidebarOpen
            ? "lg:ml-72"
            : "ml-0"
          }

        `}
      >


        <Topbar
          setOpen={setSidebarOpen}
        />



        <PageTransition>

          <main className="
            w-full
            px-6
            lg:px-8
            py-8
          ">

            {children}

          </main>


        </PageTransition>


      </div>


    </div>

  );
}


export default Layout;