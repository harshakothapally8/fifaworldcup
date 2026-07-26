import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";


function GoalsChart() {


  const data = [
    {
      stage: "Group",
      goals: 120,
    },
    {
      stage: "R16",
      goals: 28,
    },
    {
      stage: "Quarter",
      goals: 18,
    },
    {
      stage: "Semi",
      goals: 10,
    },
    {
      stage: "Final",
      goals: 6,
    },
  ];



  return (

    <div className="
      bg-white/5
      border
      border-white/10
      rounded-3xl
      p-8
      h-full
    ">


      <div className="
        flex
        justify-between
        items-center
        mb-8
      ">


        <div>

          <h2 className="
            text-3xl
            font-black
            text-white
          ">
            Goal Analysis
          </h2>


          <p className="
            text-gray-400
            mt-2
          ">
            Tournament scoring trend
          </p>

        </div>




        <div className="
          bg-yellow-400/10
          border
          border-yellow-400/30
          px-4
          py-2
          rounded-xl
          text-yellow-400
          font-black
        ">
          172 Goals
        </div>


      </div>





      <div className="
        h-[320px]
      ">


        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart data={data}>


            <defs>

              <linearGradient
                id="goalGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="0%"
                  stopColor="#facc15"
                  stopOpacity={0.35}
                />

                <stop
                  offset="100%"
                  stopColor="#facc15"
                  stopOpacity={0}
                />

              </linearGradient>


            </defs>



            <CartesianGrid
              stroke="#ffffff15"
              strokeDasharray="4 4"
            />



            <XAxis
              dataKey="stage"
              stroke="#9ca3af"
            />


            <YAxis
              stroke="#9ca3af"
            />



            <Tooltip

              contentStyle={{
                background:"#101d2d",
                border:"1px solid #ffffff20",
                borderRadius:"14px",
                color:"#fff",
              }}

            />



            <Area

              type="monotone"

              dataKey="goals"

              stroke="#facc15"

              strokeWidth={4}

              fill="url(#goalGradient)"

            />



            <Line

              type="monotone"

              dataKey="goals"

              stroke="#facc15"

              strokeWidth={3}

              dot={{
                r:5,
              }}

            />



          </AreaChart>


        </ResponsiveContainer>


      </div>


    </div>

  );

}


export default GoalsChart;