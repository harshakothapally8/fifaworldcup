import { Trophy, Goal, Star } from "lucide-react";

type Match = {
  opponent: string;
  competition: string;
  score: string;
  rating: number;
  goals: number;
  assists: number;
  motm: boolean;
};

type Props = {
  matches: Match[];
};

function RecentMatches({ matches }: Props) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mt-10">

      <h2 className="text-3xl font-black text-white mb-8">
        Recent Matches
      </h2>

      <div className="space-y-6">

        {matches.map((match, index) => (
          <div
            key={index}
            className="bg-[#101d2d] rounded-2xl p-6 border border-white/10 hover:border-yellow-400 transition"
          >
            <div className="flex justify-between items-center">

              <div>
                <h3 className="text-2xl text-white font-bold">
                  vs {match.opponent}
                </h3>

                <p className="text-gray-400">
                  {match.competition}
                </p>
              </div>

              <span className="text-yellow-400 text-xl font-black">
                {match.score}
              </span>
            </div>

            <div className="flex gap-8 mt-5 flex-wrap">

              <div className="flex items-center gap-2 text-white">
                <Star size={18} />
                {match.rating}
              </div>

              <div className="flex items-center gap-2 text-white">
                <Goal size={18} />
                {match.goals} Goals
              </div>

              <div className="text-white">
                🎯 {match.assists} Assists
              </div>

              {match.motm && (
                <div className="flex items-center gap-2 text-yellow-400">
                  <Trophy size={18} />
                  Man of the Match
                </div>
              )}

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default RecentMatches;