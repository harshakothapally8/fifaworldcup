import { useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { players } from "../../data/players";

function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filteredPlayers = useMemo(() => {
    if (!query.trim()) return [];

    return players.filter((player) =>
      player.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <div className="relative w-80">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        size={18}
      />

      <input
        type="text"
        placeholder="Search players..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400 transition"
      />

      {filteredPlayers.length > 0 && (
        <div className="absolute mt-2 w-full rounded-xl border border-white/10 bg-[#0f1724] shadow-2xl overflow-hidden z-50">
          {filteredPlayers.map((player) => (
            <div
  key={player.id}
  onClick={() => {
    navigate(`/player/${player.id}`);
    setQuery("");
  }}
  className="flex items-center gap-4 p-4 hover:bg-white/5 cursor-pointer transition"
>
              <img
                src={player.image}
                alt={player.name}
                className="w-12 h-12 rounded-full object-cover"
              />

              <div>
                <h4 className="text-white font-semibold">
                  {player.name}
                </h4>

                <p className="text-sm text-gray-400">
                  {player.country}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;