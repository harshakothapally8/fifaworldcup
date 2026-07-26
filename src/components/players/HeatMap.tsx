import { motion } from "framer-motion";

type Point = {
  x: number;
  y: number;
};

type Props = {
  points: Point[];
};

function HeatMap({ points }: Props) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mt-10">

      <h2 className="text-3xl font-black text-white mb-8">
        Player Heat Map
      </h2>

      <div className="relative mx-auto w-full max-w-md aspect-[2/3] rounded-2xl bg-green-700 border-4 border-white overflow-hidden">

        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white -translate-x-1/2" />

        <div className="absolute left-0 right-0 top-1/2 h-1 bg-white -translate-y-1/2" />

        <div className="absolute left-1/2 top-1/2 w-28 h-28 border-2 border-white rounded-full -translate-x-1/2 -translate-y-1/2" />

        <div className="absolute left-1/2 top-6 w-3 h-3 bg-white rounded-full -translate-x-1/2" />

        <div className="absolute left-1/2 bottom-6 w-3 h-3 bg-white rounded-full -translate-x-1/2" />

        <div className="absolute left-1/2 top-0 w-44 h-20 border-2 border-white border-t-0 -translate-x-1/2" />

        <div className="absolute left-1/2 bottom-0 w-44 h-20 border-2 border-white border-b-0 -translate-x-1/2" />

        {points.map((point, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              delay: index * 0.08,
            }}
            className="absolute w-5 h-5 rounded-full bg-red-500 opacity-70 shadow-[0_0_15px_rgba(255,0,0,0.8)]"
            style={{
              left: `${point.x}%`,
              top: `${point.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}

      </div>

    </div>
  );
}

export default HeatMap;