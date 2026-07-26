import { motion } from "framer-motion";

type Props = {
  goals: number;
  assists: number;
  rating: number;
  shots: number;
  passAccuracy: number;
};

function PerformanceBars({
  goals,
  assists,
  rating,
  shots,
  passAccuracy,
}: Props) {
  const stats = [
    {
      title: "Goals",
      value: goals,
      max: 10,
      color: "bg-yellow-400",
    },
    {
      title: "Assists",
      value: assists,
      max: 10,
      color: "bg-blue-500",
    },
    {
      title: "Rating",
      value: rating,
      max: 10,
      color: "bg-green-500",
    },
    {
      title: "Shots",
      value: shots,
      max: 35,
      color: "bg-red-500",
    },
    {
      title: "Pass Accuracy",
      value: passAccuracy,
      max: 100,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mt-10">

      <h2 className="text-3xl font-black text-white mb-8">
        Performance Breakdown
      </h2>

      <div className="space-y-8">

        {stats.map((stat) => {

          const width = (stat.value / stat.max) * 100;

          return (
            <div key={stat.title}>

              <div className="flex justify-between mb-2">

                <span className="text-gray-300 font-semibold">
                  {stat.title}
                </span>

                <span className="text-white font-bold">
                  {stat.value}
                </span>

              </div>

              <div className="h-4 bg-[#101d2d] rounded-full overflow-hidden">

                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${width}%` }}
                  transition={{
                    duration: 1.2,
                    ease: "easeOut",
                  }}
                  className={`h-full ${stat.color}`}
                />

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default PerformanceBars;