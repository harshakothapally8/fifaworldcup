import { motion } from "framer-motion";
import hero from "../../assets/hero.png";


function Hero() {

  return (

    <motion.section

      initial={{
        opacity:0,
        y:20
      }}

      animate={{
        opacity:1,
        y:0
      }}

      transition={{
        duration:0.6
      }}

      className="
        relative
        w-full
        min-h-[420px]
        overflow-hidden
        rounded-3xl
        border
        border-white/10
      "

    >


      <img

        src={hero}

        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
        "

      />



      <div

        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-[#07111d]
          via-[#07111dcc]
          to-transparent
        "

      />




      <div

        className="
          relative
          z-10
          w-full
          h-full
          min-h-[420px]
          flex
          items-center
          px-10
          lg:px-16
        "

      >


        <div className="
          max-w-3xl
        ">


          <p className="
            text-yellow-400
            font-bold
            tracking-widest
            text-sm
            mb-4
          ">
            FIFA WORLD CUP 2022 ANALYTICS
          </p>



          <h1 className="
            text-white
            text-5xl
            lg:text-7xl
            font-black
            leading-tight
          ">

            THE

            <br/>

            <span className="
              text-yellow-400
            ">
              FINAL WHISTLE
            </span>

          </h1>



          <p className="
            text-gray-300
            text-lg
            mt-5
            max-w-xl
          ">

            Explore player performance, team analytics
            and football intelligence.

          </p>


        </div>


      </div>


    </motion.section>

  );

}


export default Hero;