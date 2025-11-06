import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const HowItWorksPage = () => {
  const [soilType, setSoilType] = useState("");
  const [ph, setPh] = useState("");
  const [temperature, setTemperature] = useState("");
  const [rainfall, setRainfall] = useState("");
  const [showAlternate, setShowAlternate] = useState(false);
  const [recommendedCrop, setRecommendedCrop] = useState("");
  const [alternateCrop, setAlternateCrop] = useState("");
  const [alternateInstructions, setAlternateInstructions] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Dummy logic (replace with API or ML backend)
    if (soilType.toLowerCase() === "loamy" && parseFloat(ph) >= 6.0 && parseFloat(ph) <= 7.5) {
      setRecommendedCrop("Recommended Crop: Wheat 🌾");
      if (showAlternate) {
        setAlternateCrop("🌽 Alternate Crop Suggestion: Maize");
        setAlternateInstructions(
          `To grow maize:\n
1. Prepare soil with good drainage.\n
2. Maintain soil pH between 5.5 and 7.0.\n
3. Ideal temperature: 20°C to 30°C.\n
4. Needs 500-800 mm rainfall.\n
5. Use nitrogen-rich fertilizer.\n
6. Weed regularly and irrigate during dry spells.`
        );
      } else {
        setAlternateCrop("");
        setAlternateInstructions("");
      }
    } else {
      setRecommendedCrop("Sorry, no suitable crop found for given inputs.");
      setAlternateCrop("");
      setAlternateInstructions("");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground px-4">
      <Header />
      <main className="pt-16 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Crop Recommendation</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1">Soil Type (e.g., Loamy)</label>
            <input
              type="text"
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1">Soil pH (e.g., 6.5)</label>
            <input
              type="number"
              step="0.1"
              value={ph}
              onChange={(e) => setPh(e.target.value)}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1">Temperature (°C)</label>
            <input
              type="number"
              value={temperature}
              onChange={(e) => setTemperature(e.target.value)}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1">Rainfall (mm)</label>
            <input
              type="number"
              value={rainfall}
              onChange={(e) => setRainfall(e.target.value)}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="alternate"
              checked={showAlternate}
              onChange={(e) => setShowAlternate(e.target.checked)}
            />
            <label htmlFor="alternate">Need alternate crop recommendation</label>
          </div>
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
          >
            Submit
          </button>
        </form>

        {recommendedCrop && (
          <div className="mt-6 p-4 border rounded bg-muted">
            <h2 className="text-xl font-semibold">{recommendedCrop}</h2>
          </div>
        )}

        {alternateCrop && (
          <div className="mt-4 p-4 border rounded bg-muted">
            <h3 className="text-lg font-medium">{alternateCrop}</h3>
            <pre className="whitespace-pre-wrap mt-2">{alternateInstructions}</pre>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default HowItWorksPage;
