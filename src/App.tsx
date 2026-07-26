import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";

import Dashboard from "./pages/Dashboard";

import PlayerProfile from "./pages/PlayerProfile";
import ComparePlayers from "./pages/ComparePlayers";
import TeamDashboard from "./pages/TeamDashboard";
import MatchPredictor from "./pages/MatchPredictor";
import Standings from "./pages/Standings";


function App() {

  return (

    <Layout>

      <Routes>


        <Route
          path="/"
          element={<Dashboard />}
        />



        <Route
          path="/player/:id"
          element={<PlayerProfile />}
        />



        <Route
          path="/compare"
          element={<ComparePlayers />}
        />



        <Route
          path="/teams-dashboard"
          element={<TeamDashboard />}
        />



        <Route
          path="/predict"
          element={<MatchPredictor />}
        />



        <Route
          path="/standings"
          element={<Standings />}
        />


      </Routes>


    </Layout>

  );

}


export default App;