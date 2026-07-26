import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";


function PossessionChart() {


  const data = [
    {
      name:"Argentina",
      value:54,
    },
    {
      name:"France",
      value:46,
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
        mb-6
      ">
        Possession Analysis
      </h2>



      <div className="
        h-[300px]
        relative
      ">


        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <PieChart>


            <Pie
              data={data}
              dataKey="value"
              innerRadius={80}
              outerRadius={110}
              paddingAngle={6}
            >

              <Cell fill="#facc15"/>
              <Cell fill="#334155"/>

            </Pie>


          </PieChart>


        </ResponsiveContainer>





        <div className="
          absolute
          inset-0
          flex
          flex-col
          items-center
          justify-center
        ">


          <h3 className="
            text-5xl
            text-white
            font-black
          ">
            54%
          </h3>


          <p className="
            text-gray-400
          ">
            Argentina
          </p>


        </div>


      </div>





      <div className="
        flex
        justify-center
        gap-8
      ">


        <div className="text-center">

          <p className="text-gray-400">
            Argentina
          </p>

          <p className="
            text-yellow-400
            text-2xl
            font-black
          ">
            54%
          </p>

        </div>




        <div className="text-center">

          <p className="text-gray-400">
            France
          </p>

          <p className="
            text-white
            text-2xl
            font-black
          ">
            46%
          </p>

        </div>


      </div>


    </div>

  );

}


export default PossessionChart;