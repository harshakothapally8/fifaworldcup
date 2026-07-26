import Navbar from "../components/layout/Navbar";
import Hero from "../components/hero/Hero";
import Highlights from "../components/analytics/Highlights";
import TopScorers from "../components/analytics/TopScorers";
import FeaturedPlayers from "../components/players/FeaturedPlayers";
import FeaturedTeams from "../components/teams/FeaturedTeams";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Highlights />
      <TopScorers />
      <FeaturedPlayers />
      <FeaturedTeams />
      <Footer />
    </>
  );
}

export default Home;