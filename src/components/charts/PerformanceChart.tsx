import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

type ChartPoint = {
  stat: string;
  value: number;
};

type Props = {
  data: ChartPoint[];
};

function PerformanceChart({ data }: Props) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mt-10">

      <h2 className="text-3xl font-black text-white mb-8">
        Performance Radar
      </h2>

      <div className="w-full h-[420px]">

        <ResponsiveContainer width="100%" height="100%">

          <RadarChart data={data}>

            <PolarGrid stroke="#374151" />

            <PolarAngleAxis
              dataKey="stat"
              tick={{ fill: "#ffffff", fontSize: 14 }}
            />

            <PolarRadiusAxis
              tick={{ fill: "#9ca3af" }}
            />

            <Radar
              dataKey="value"
              stroke="#facc15"
              fill="#facc15"
              fillOpacity={0.55}
            />

          </RadarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default PerformanceChart;