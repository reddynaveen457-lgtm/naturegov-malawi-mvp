import { useState, useEffect } from 'react';
import { Sprout, Cloud, Sun, Droplets, Wind, Bot } from 'lucide-react';
import api from '../utils/api';

const seasonLabels = { 'dry-hot': 'Dry Hot (Sep-Nov)', 'rainy': 'Rainy (Dec-Mar)', 'dry-cool': 'Dry Cool (May-Aug)' };

export default function Agriculture() {
  const [season, setSeason] = useState('rainy');
  const [suggestions, setSuggestions] = useState(null);
  const [weather, setWeather] = useState(null);
  const [aiQuery, setAiQuery] = useState('');
  const [aiAdvice, setAiAdvice] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get(`/agriculture/suggestions?season=${season}`),
      api.get('/agriculture/weather'),
    ])
      .then(([sugRes, wRes]) => {
        setSuggestions(sugRes.data);
        setWeather(wRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [season]);

  const getAiAdvice = async () => {
    setAiLoading(true);
    try {
      const { data } = await api.post('/agriculture/ai-advice', { season, query: aiQuery });
      setAiAdvice(data.advice);
    } catch (err) {
      setAiAdvice('Failed to get advice. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const weatherIcon = (condition) => {
    if (condition?.includes('Rain')) return <Droplets size={18} className="text-blue-500" />;
    if (condition?.includes('Cloud')) return <Cloud size={18} className="text-gray-400" />;
    return <Sun size={18} className="text-yellow-500" />;
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="text-gray-500">Loading...</div></div>;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Sprout className="text-green-500" /> Agriculture Advisory
        </h1>
        <p className="text-gray-500 text-sm mt-1">Seasonal crop suggestions and weather information for Malawi</p>
      </div>

      <div className="flex gap-2 mb-6">
        {Object.entries(seasonLabels).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setSeason(key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${season === key ? 'bg-emerald-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {weather && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Cloud size={18} className="text-blue-500" />
              Weather - {weather.location}
            </h3>
            <div className="flex items-center gap-3 mb-4 p-3 bg-blue-50 rounded-lg">
              <Sun size={32} className="text-yellow-500" />
              <div>
                <p className="text-2xl font-bold text-gray-800">{weather.current.temp}</p>
                <p className="text-sm text-gray-500">{weather.current.condition}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-1 text-gray-600"><Droplets size={14} /> {weather.current.humidity}</div>
              <div className="flex items-center gap-1 text-gray-600"><Wind size={14} /> {weather.current.wind}</div>
            </div>
            <div className="mt-4 space-y-2">
              {weather.forecast.map((day, i) => (
                <div key={i} className="flex items-center justify-between text-sm py-1">
                  <span className="text-gray-600 w-20">{day.day}</span>
                  {weatherIcon(day.condition)}
                  <span className="text-gray-800">{day.high}/{day.low}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="lg:col-span-2">
          {suggestions && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-semibold text-gray-800 mb-1">{suggestions.season}</h3>
              <div className="flex gap-4 text-xs text-gray-500 mb-4">
                <span>Temp: {suggestions.weather.temp}</span>
                <span>Humidity: {suggestions.weather.humidity}</span>
                <span>Rainfall: {suggestions.weather.rainfall}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {suggestions.crops.map((crop, i) => (
                  <div key={i} className="border border-gray-100 rounded-lg p-4 hover:shadow-sm transition-shadow">
                    <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                      <Sprout size={16} className="text-green-500" />
                      {crop.name}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">{crop.description}</p>
                    <p className="text-xs text-emerald-700 mt-2 bg-emerald-50 p-2 rounded">
                      Tip: {crop.plantingTip}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <Bot size={18} className="text-purple-500" />
          AI Agriculture Advisor
        </h3>
        <div className="flex gap-3">
          <input
            type="text"
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm"
            placeholder="Ask about farming, crops, soil management..."
          />
          <button
            onClick={getAiAdvice}
            disabled={aiLoading}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 text-sm disabled:opacity-50"
          >
            {aiLoading ? 'Thinking...' : 'Get Advice'}
          </button>
        </div>
        {aiAdvice && (
          <div className="mt-4 p-4 bg-purple-50 rounded-lg text-sm text-gray-700">
            <p className="font-medium text-purple-800 mb-1">AI Suggestion:</p>
            {aiAdvice}
          </div>
        )}
      </div>
    </div>
  );
}
