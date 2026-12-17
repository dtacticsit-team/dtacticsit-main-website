import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function BackButton() {
  const navigate = useNavigate();

  const handleBack = () => {
    const historyIndex = window.history.state?.idx;
    navigate(typeof historyIndex === "number" && historyIndex > 0 ? -1 : "/");
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-white"
    >
      <ArrowLeft size={16} aria-hidden="true" />
      Back
    </button>
  );
}
