import { motion } from "framer-motion";

type Achievement = {
  title: string;
  count: number;
  icon: string;
};

type Props = {
  items: Achievement[];
};

function Achievements({ items }: Props) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mt-10">

      <h2 className="text-3xl font-black text-white mb-8">
        Trophy Cabinet
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        {items.map((item, index) => (

          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.15,
              duration: 0.5,
            }}
            viewport={{ once: true }}
            className="bg-[#101d2d] border border-white/10 rounded-2xl p-6 hover:border-yellow-400 hover:scale-105 transition-all"
          >

            <div className="text-5xl">
              {item.icon}
            </div>

            <h3 className="text-white text-2xl font-bold mt-4">
              {item.title}
            </h3>

            <p className="text-yellow-400 text-4xl font-black mt-3">
              × {item.count}
            </p>

          </motion.div>

        ))}

      </div>

    </div>
  );
}

export default Achievements;