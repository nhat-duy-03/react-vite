import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../contexts/AppContext";

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <Button onClick={() => navigate(-1)} variant="secondary">
        ← Back Home
      </Button>
      <h1 className="text-3xl font-bold text-gray-800">
        About our React Vite TS app
      </h1>
    </div>
  );
}
