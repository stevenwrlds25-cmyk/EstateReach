import { useNavigate } from "react-router-dom";
import { ChromaticButton } from "../components/chromatic-button";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#080711] flex flex-col items-center justify-center text-white">
      <h1 className="text-6xl font-bold">
        Welcome to <span className="text-purple-500">JobFinder</span>
      </h1>

      <p className="mt-5 text-gray-400">
        Find your next career opportunity.
      </p>

      <div className="mt-10">
        <ChromaticButton
          color="#b126ff"
          hoverEffect
          onClick={() => navigate("/home")}
        >
          Get Started →
        </ChromaticButton>
      </div>
    </div>
  );
}

export default Welcome;