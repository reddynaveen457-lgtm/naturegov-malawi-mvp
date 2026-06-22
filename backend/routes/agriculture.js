const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

const cropSuggestions = {
  'dry-hot': {
    season: 'Dry Hot Season (September - November)',
    crops: [
      { name: 'Tobacco', description: 'Primary cash crop, requires well-drained soils', plantingTip: 'Start seedbeds in September' },
      { name: 'Cotton', description: 'Suitable for lower elevation areas', plantingTip: 'Plant with first rains expected in November' },
      { name: 'Groundnuts', description: 'Good rotation crop for nitrogen fixing', plantingTip: 'Prepare land during dry season for early planting' },
    ],
    weather: { temp: '28-35C', humidity: '40-55%', rainfall: 'Minimal' },
  },
  'rainy': {
    season: 'Rainy Season (December - March)',
    crops: [
      { name: 'Maize', description: 'Staple food crop, most widely grown', plantingTip: 'Plant within 2 weeks of first effective rains' },
      { name: 'Rice', description: 'Grown in wetland areas and river valleys', plantingTip: 'Transplant seedlings when rains are established' },
      { name: 'Cassava', description: 'Drought-tolerant staple, flexible planting', plantingTip: 'Plant stem cuttings at start of rains' },
      { name: 'Soybeans', description: 'Growing demand for oil and livestock feed', plantingTip: 'Plant in December with inoculant treatment' },
    ],
    weather: { temp: '22-30C', humidity: '70-85%', rainfall: '150-250mm/month' },
  },
  'dry-cool': {
    season: 'Dry Cool Season (May - August)',
    crops: [
      { name: 'Wheat', description: 'Winter crop grown under irrigation', plantingTip: 'Plant in May-June in irrigated areas' },
      { name: 'Vegetables', description: 'Tomatoes, onions, cabbage for local markets', plantingTip: 'Use dimba (irrigated garden) cultivation' },
      { name: 'Beans', description: 'Important protein source, short growing season', plantingTip: 'Plant in residual moisture or irrigated fields' },
    ],
    weather: { temp: '15-25C', humidity: '45-60%', rainfall: 'Very low' },
  },
};

const mockAIAdvice = (season, query) => {
  const adviceMap = {
    'dry-hot': `For the dry hot season in Malawi, focus on land preparation and seedbed management. Consider drought-resistant varieties. ${query ? `Regarding "${query}": Ensure adequate irrigation infrastructure is in place before planting.` : ''}`,
    'rainy': `During the rainy season, prioritize maize and legume intercropping for food security. ${query ? `Regarding "${query}": Monitor soil moisture and apply fertilizer in split doses.` : ''}`,
    'dry-cool': `The cool dry season is ideal for irrigated crops and vegetable production. ${query ? `Regarding "${query}": Use mulching to conserve soil moisture in garden beds.` : ''}`,
  };
  return adviceMap[season] || 'Please select a valid season for tailored agricultural advice.';
};

router.get('/suggestions', auth, async (req, res) => {
  try {
    const { season } = req.query;
    if (season && cropSuggestions[season]) {
      return res.json(cropSuggestions[season]);
    }
    res.json(cropSuggestions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/weather', auth, async (req, res) => {
  try {
    res.json({
      location: 'Lilongwe, Malawi',
      current: { temp: '26C', humidity: '65%', condition: 'Partly Cloudy', wind: '12 km/h NE' },
      forecast: [
        { day: 'Today', high: '28C', low: '18C', condition: 'Partly Cloudy' },
        { day: 'Tomorrow', high: '30C', low: '19C', condition: 'Sunny' },
        { day: 'Day 3', high: '27C', low: '17C', condition: 'Light Rain' },
        { day: 'Day 4', high: '25C', low: '16C', condition: 'Rainy' },
        { day: 'Day 5', high: '29C', low: '18C', condition: 'Sunny' },
      ],
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/ai-advice', auth, async (req, res) => {
  try {
    const { season, query } = req.body;
    const advice = mockAIAdvice(season || 'rainy', query);
    res.json({ advice, source: 'mock', season });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
