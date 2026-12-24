import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import UserProfileView from "./pages/userProfileView";
import ExploreNGOs from "./pages/ExploreNGOs";
import CreateNGO from "./pages/CreateNGO";
import NGODetails from "./pages/NGODetails";
import Collaborations from "./pages/Collaborations";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/user-profile" element={<UserProfileView />} />
        <Route path="/explore-ngos" element={<ExploreNGOs />} />
        <Route path="/create-ngo" element={<CreateNGO />} />
        <Route path="/ngos/:id" element={<NGODetails />} />
        <Route path="/collaborations" element={<Collaborations />}/>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;