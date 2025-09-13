import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Leaf, Cloud, MapPin, TrendingUp, AlertCircle, Calendar, Droplets, Thermometer, Activity, DollarSign } from 'lucide-react';

// Sample crop database with realistic agricultural data
const cropDatabase = {
  rice: {
    name: 'Rice',
    minTemp: 20, maxTemp: 35,
    minRainfall: 1200, maxRainfall: 2500,
    soilPH: [5.5, 7.0],
    nitrogen: [40, 80], phosphorus: [20, 40], potassium: [20, 40],
    growthPeriod: 120,
    waterRequirement: 'High',
    profitability: 85,
    sustainability: 70,
    marketDemand: 90
  },
  wheat: {
    name: 'Wheat',
    minTemp: 12, maxTemp: 25,
    minRainfall: 300, maxRainfall: 800,
    soilPH: [6.0, 7.5],
    nitrogen: [60, 120], phosphorus: [30, 60], potassium: [40, 80],
    growthPeriod: 90,
    waterRequirement: 'Medium',
    profitability: 78,
    sustainability: 80,
    marketDemand: 85
  },
  maize: {
    name: 'Maize (Corn)',
    minTemp: 18, maxTemp: 30,
    minRainfall: 600, maxRainfall: 1200,
    soilPH: [5.8, 7.0],
    nitrogen: [80, 150], phosphorus: [40, 80], potassium: [60, 120],
    growthPeriod: 100,
    waterRequirement: 'Medium',
    profitability: 82,
    sustainability: 85,
    marketDemand: 88
  },
  sugarcane: {
    name: 'Sugarcane',
    minTemp: 20, maxTemp: 30,
    minRainfall: 1200, maxRainfall: 2000,
    soilPH: [6.0, 8.0],
    nitrogen: [150, 300], phosphorus: [60, 120], potassium: [100, 200],
    growthPeriod: 365,
    waterRequirement: 'Very High',
    profitability: 90,
    sustainability: 60,
    marketDemand: 80
  },
  cotton: {
    name: 'Cotton',
    minTemp: 21, maxTemp: 30,
    minRainfall: 600, maxRainfall: 1200,
    soilPH: [5.8, 8.0],
    nitrogen: [60, 120], phosphorus: [30, 60], potassium: [40, 80],
    growthPeriod: 180,
    waterRequirement: 'Medium',
    profitability: 75,
    sustainability: 70,
    marketDemand: 85
  },
  soybean: {
    name: 'Soybean',
    minTemp: 20, maxTemp: 30,
    minRainfall: 600, maxRainfall: 1000,
    soilPH: [6.0, 7.0],
    nitrogen: [20, 40], phosphorus: [30, 60], potassium: [40, 80],
    growthPeriod: 100,
    waterRequirement: 'Medium',
    profitability: 80,
    sustainability: 90,
    marketDemand: 82
  }
};

const SmartCropAdvisor = () => {
  const [activeTab, setActiveTab] = useState('input');
  const [farmData, setFarmData] = useState({
    location: '',
    farmSize: '',
    soilPH: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    temperature: '',
    rainfall: '',
    humidity: ''
  });
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  // AI-based crop recommendation algorithm
  const generateRecommendations = () => {
    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      const scores = [];

      Object.entries(cropDatabase).forEach(([key, crop]) => {
        let score = 0;
        let reasons = [];

        // Temperature compatibility
        const temp = parseFloat(farmData.temperature);
        if (temp >= crop.minTemp && temp <= crop.maxTemp) {
          score += 25;
          reasons.push('Optimal temperature range');
        } else if (Math.abs(temp - (crop.minTemp + crop.maxTemp) / 2) <= 5) {
          score += 15;
          reasons.push('Acceptable temperature');
        }

        // Rainfall compatibility
        const rainfall = parseFloat(farmData.rainfall);
        if (rainfall >= crop.minRainfall && rainfall <= crop.maxRainfall) {
          score += 25;
          reasons.push('Perfect rainfall conditions');
        } else if (rainfall >= crop.minRainfall * 0.8 && rainfall <= crop.maxRainfall * 1.2) {
          score += 15;
          reasons.push('Good rainfall conditions');
        }

        // Soil pH compatibility
        const pH = parseFloat(farmData.soilPH);
        if (pH >= crop.soilPH[0] && pH <= crop.soilPH[1]) {
          score += 20;
          reasons.push('Suitable soil pH');
        }

        // Nutrient availability
        const n = parseFloat(farmData.nitrogen);
        const p = parseFloat(farmData.phosphorus);
        const k = parseFloat(farmData.potassium);

        if (n >= crop.nitrogen[0] && p >= crop.phosphorus[0] && k >= crop.potassium[0]) {
          score += 20;
          reasons.push('Adequate nutrient levels');
        } else if (n >= crop.nitrogen[0] * 0.8 && p >= crop.phosphorus[0] * 0.8 && k >= crop.potassium[0] * 0.8) {
          score += 10;
          reasons.push('Moderate nutrient levels');
        }

        // Market factors
        score += crop.marketDemand * 0.1;

        if (score > 0) {
          scores.push({
            crop: crop.name,
            score: Math.min(100, Math.round(score)),
            reasons: reasons,
            profitability: crop.profitability,
            sustainability: crop.sustainability,
            waterRequirement: crop.waterRequirement,
            growthPeriod: crop.growthPeriod,
            marketDemand: crop.marketDemand
          });
        }
      });

      // Sort by score and take top 5
      const sortedRecommendations = scores.sort((a, b) => b.score - a.score).slice(0, 5);
      setRecommendations(sortedRecommendations);
      setLoading(false);
      setActiveTab('results');
    }, 2000);
  };

  const handleInputChange = (field, value) => {
    setFarmData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const weatherData = [
    { month: 'Jan', temp: 22, rainfall: 15 },
    { month: 'Feb', temp: 25, rainfall: 20 },
    { month: 'Mar', temp: 28, rainfall: 35 },
    { month: 'Apr', temp: 32, rainfall: 45 },
    { month: 'May', temp: 35, rainfall: 80 },
    { month: 'Jun', temp: 33, rainfall: 150 },
    { month: 'Jul', temp: 30, rainfall: 200 },
    { month: 'Aug', temp: 29, rainfall: 180 },
    { month: 'Sep', temp: 28, rainfall: 120 },
    { month: 'Oct', temp: 26, rainfall: 60 },
    { month: 'Nov', temp: 24, rainfall: 25 },
    { month: 'Dec', temp: 21, rainfall: 10 }
  ];

  const marketTrends = [
    { crop: 'Rice', price: 2800, trend: '+5%' },
    { crop: 'Wheat', price: 2200, trend: '+3%' },
    { crop: 'Maize', price: 1800, trend: '+8%' },
    { crop: 'Cotton', price: 5500, trend: '-2%' },
    { crop: 'Soybean', price: 4200, trend: '+12%' }
  ];

  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Leaf className="h-12 w-12 text-green-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">Smart Crop Advisor</h1>
          </div>
          <p className="text-gray-600 text-lg">AI-Powered Crop Recommendation System for Smart Farming</p>
          <div className="mt-2 text-sm text-blue-600 font-medium">Smart India Hackathon 2025 • Agriculture & Rural Development</div>
        </header>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-lg">
            {[
              { id: 'input', label: 'Farm Data', icon: MapPin },
              { id: 'results', label: 'Recommendations', icon: TrendingUp },
              { id: 'market', label: 'Market Insights', icon: DollarSign },
              { id: 'weather', label: 'Weather', icon: Cloud }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-3 rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-green-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Tab */}
        {activeTab === 'input' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <MapPin className="h-6 w-6 mr-2 text-green-600" />
                Farm Location & Size
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    placeholder="Enter your location (e.g., Punjab, India)"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    value={farmData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Farm Size (acres)</label>
                  <input
                    type="number"
                    placeholder="Enter farm size"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    value={farmData.farmSize}
                    onChange={(e) => handleInputChange('farmSize', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Activity className="h-6 w-6 mr-2 text-blue-600" />
                Soil Parameters
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Soil pH</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="6.5"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={farmData.soilPH}
                    onChange={(e) => handleInputChange('soilPH', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nitrogen (N)</label>
                  <input
                    type="number"
                    placeholder="80"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={farmData.nitrogen}
                    onChange={(e) => handleInputChange('nitrogen', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phosphorus (P)</label>
                  <input
                    type="number"
                    placeholder="40"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={farmData.phosphorus}
                    onChange={(e) => handleInputChange('phosphorus', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Potassium (K)</label>
                  <input
                    type="number"
                    placeholder="60"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={farmData.potassium}
                    onChange={(e) => handleInputChange('potassium', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Cloud className="h-6 w-6 mr-2 text-purple-600" />
                Climate Data
              </h2>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Average Temperature (°C)</label>
                  <input
                    type="number"
                    placeholder="25"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    value={farmData.temperature}
                    onChange={(e) => handleInputChange('temperature', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Annual Rainfall (mm)</label>
                  <input
                    type="number"
                    placeholder="1200"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    value={farmData.rainfall}
                    onChange={(e) => handleInputChange('rainfall', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Humidity (%)</label>
                  <input
                    type="number"
                    placeholder="70"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    value={farmData.humidity}
                    onChange={(e) => handleInputChange('humidity', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Get AI-Powered Recommendations</h3>
              <p className="mb-6 opacity-90">Our advanced machine learning algorithm analyzes your farm data to provide personalized crop recommendations.</p>
              <button
                onClick={generateRecommendations}
                disabled={loading || !farmData.temperature || !farmData.rainfall || !farmData.soilPH}
                className="w-full bg-white text-green-600 py-3 px-6 rounded-lg font-bold text-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Analyzing Your Farm Data...' : 'Generate Crop Recommendations'}
              </button>
            </div>
          </div>
        )}

        {/* Results Tab */}
        {activeTab === 'results' && (
          <div className="space-y-6">
            {recommendations.length === 0 ? (
              <div className="text-center py-12">
                <Leaf className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No Recommendations Yet</h3>
                <p className="text-gray-500">Please enter your farm data and generate recommendations first.</p>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Your Personalized Crop Recommendations</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendations.map((rec, index) => (
                    <div key={index} className={`bg-white rounded-xl shadow-lg overflow-hidden ${index === 0 ? 'ring-4 ring-green-500' : ''}`}>
                      {index === 0 && (
                        <div className="bg-green-500 text-white text-center py-2 font-bold">
                          🏆 TOP RECOMMENDATION
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-xl font-bold text-gray-900">{rec.crop}</h3>
                          <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-bold">
                            {rec.score}% Match
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Profitability</span>
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-green-600 h-2 rounded-full"
                                style={{ width: `${rec.profitability}%` }}
                              ></div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Sustainability</span>
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${rec.sustainability}%` }}
                              ></div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Market Demand</span>
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-purple-600 h-2 rounded-full"
                                style={{ width: `${rec.marketDemand}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div className="flex items-center">
                              <Droplets className="h-4 w-4 text-blue-500 mr-1" />
                              <span>{rec.waterRequirement}</span>
                            </div>
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 text-green-500 mr-1" />
                              <span>{rec.growthPeriod} days</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4">
                          <h4 className="font-semibold text-gray-800 mb-2">Why This Crop:</h4>
                          <ul className="text-sm text-gray-600 space-y-1">
                            {rec.reasons.map((reason, idx) => (
                              <li key={idx} className="flex items-start">
                                <span className="text-green-500 mr-1">•</span>
                                {reason}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Comparison Chart */}
                <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Crop Comparison Analysis</h3>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={recommendations}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="crop" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="score" fill="#10B981" name="Suitability Score" />
                        <Bar dataKey="profitability" fill="#3B82F6" name="Profitability" />
                        <Bar dataKey="sustainability" fill="#F59E0B" name="Sustainability" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Market Tab */}
        {activeTab === 'market' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <DollarSign className="h-6 w-6 mr-2 text-green-600" />
                Current Market Prices
              </h2>
              <div className="space-y-4">
                {marketTrends.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.crop}</h3>
                      <p className="text-sm text-gray-600">Per quintal</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-900">₹{item.price}</p>
                      <p className={`text-sm font-medium ${
                        item.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {item.trend} this month
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2 text-blue-600" />
                Market Insights
              </h2>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <h3 className="font-semibold text-green-800">Rising Demand</h3>
                  <p className="text-sm text-green-700 mt-1">Soybean and Maize showing strong market demand with 12% and 8% price increases respectively.</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <h3 className="font-semibold text-blue-800">Stable Markets</h3>
                  <p className="text-sm text-blue-700 mt-1">Rice and Wheat maintain steady prices with consistent demand throughout the year.</p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                  <h3 className="font-semibold text-yellow-800">Export Opportunities</h3>
                  <p className="text-sm text-yellow-700 mt-1">Government initiatives supporting agricultural exports create new revenue opportunities.</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                  <h3 className="font-semibold text-purple-800">Seasonal Trends</h3>
                  <p className="text-sm text-purple-700 mt-1">Plan harvesting timing to align with peak market prices during festival seasons.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Weather Tab */}
        {activeTab === 'weather' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Cloud className="h-6 w-6 mr-2 text-blue-600" />
                Annual Weather Pattern
              </h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weatherData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="temp" orientation="left" />
                    <YAxis yAxisId="rain" orientation="right" />
                    <Tooltip />
                    <Line yAxisId="temp" type="monotone" dataKey="temp" stroke="#EF4444" strokeWidth={3} name="Temperature (°C)" />
                    <Line yAxisId="rain" type="monotone" dataKey="rainfall" stroke="#3B82F6" strokeWidth={3} name="Rainfall (mm)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <Thermometer className="h-8 w-8 text-red-500" />
                  <span className="text-2xl font-bold text-gray-900">28°C</span>
                </div>
                <h3 className="font-semibold text-gray-800">Current Temperature</h3>
                <p className="text-sm text-gray-600">Optimal for most crops</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <Droplets className="h-8 w-8 text-blue-500" />
                  <span className="text-2xl font-bold text-gray-900">75%</span>
                </div>
                <h3 className="font-semibold text-gray-800">Humidity</h3>
                <p className="text-sm text-gray-600">Good for crop growth</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <Cloud className="h-8 w-8 text-gray-500" />
                  <span className="text-2xl font-bold text-gray-900">45mm</span>
                </div>
                <h3 className="font-semibold text-gray-800">Weekly Rainfall</h3>
                <p className="text-sm text-gray-600">Adequate moisture</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-2 flex items-center">
                <AlertCircle className="h-5 w-5 mr-2" />
                Weather Advisory
              </h3>
              <p className="opacity-90">Monsoon season approaching. Consider water-intensive crops like rice and sugarcane for optimal yields.</p>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center py-8 mt-12">
          <div className="border-t border-gray-200 pt-8">
            <p className="text-gray-600">
              © 2025 Smart Crop Advisor • Developed for Smart India Hackathon 2025
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Empowering farmers with AI-driven agricultural insights
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default SmartCropAdvisor;