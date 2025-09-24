import React, { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Fix for Leaflet marker icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

// Define icon creation function to ensure icons are created after component mounts
const createIcons = () => {
  // Custom SVG icons for different float types
  const yellowCandleIcon = L.divIcon({
    html: `<svg width="20" height="30" viewBox="0 0 20 30" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="5" width="4" height="20" fill="#070706ff" />
      <rect x="6" y="3" width="8" height="2" fill="#090909ff" />
      <line x1="10" y1="0" x2="10" y2="3" stroke="#090909ff" stroke-width="2" />
    </svg>`,
    className: 'yellow-candle-icon',
    iconSize: [10, 20],
    iconAnchor: [10, 30],
    popupAnchor: [0, -30],
  });

  const greenCandleIcon = L.divIcon({
    html: `<svg width="20" height="30" viewBox="0 0 20 30" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="5" width="4" height="20" fill="#00C853" />
      <rect x="6" y="3" width="8" height="2" fill="#00C853" />
      <line x1="10" y1="0" x2="10" y2="3" stroke="#00C853" stroke-width="2" />
    </svg>`,
    className: 'green-candle-icon',
    iconSize: [20, 30],
    iconAnchor: [10, 30],
    popupAnchor: [0, -30],
  });
  
  return { yellowCandleIcon, greenCandleIcon };
};

// Dummy data for floats near Mumbai ( change the latitude values to be near Mumbai)
const mumbaiFloats = [
  { id: 'M001', wmo: 2901234, lat: 18.0760, lng: 72.5577, status: 'Active', deployYear: 2021, type: 'Argo', profiles: 120 },
  { id: 'M002', wmo: 2901235, lat: 18.93603, lng: 72.5377, status: 'Active', deployYear: 2022, type: 'Argo', profiles: 95 },
  { id: 'M003', wmo: 2901236, lat: 18.83460, lng: 71.30666, status: 'Active', deployYear: 2020, type: 'Argo', profiles: 150 },
  { id: 'M004', wmo: 2901237, lat: 19.0755, lng: 72.1670, status: 'Inactive', deployYear: 2019, type: 'Argo', profiles: 200 },
  { id: 'M005', wmo: 2901238, lat: 18.68220, lng: 71.9982, status: 'Active', deployYear: 2023, type: 'Argo', profiles: 45 },

];

// Dummy data for BCG floats in Arabian Sea
const arabicSeaBCGFloats = [
  { id: 'A001', wmo: 2902345, lat: 18.50, lng: 70.20, status: 'Active', deployYear: 2021, type: 'BCG', profiles: 130 },
  { id: 'A002', wmo: 2902346, lat: 16.84, lng: 69.72, status: 'Active', deployYear: 2022, type: 'BCG', profiles: 85 },
  { id: 'A003', wmo: 2902347, lat: 13.45, lng: 66.98, status: 'Active', deployYear: 2020, type: 'BCG', profiles: 160 },
  { id: 'A005', wmo: 2902349, lat: 11.23, lng: 63.12, status: 'Active', deployYear: 2023, type: 'BCG', profiles: 55 },
  { id: 'A006', wmo: 2902350, lat: 15.56, lng: 70.45, status: 'Active', deployYear: 2022, type: 'BCG', profiles: 95 },
  { id: 'A007', wmo: 2902351, lat: 17.34, lng: 65.21, status: 'Active', deployYear: 2021, type: 'BCG', profiles: 120 },
  { id: 'A008', wmo: 2902352, lat: 19.48, lng: 59.87, status: 'Inactive', deployYear: 2020, type: 'BCG', profiles: 190 },
  { id: 'A009', wmo: 2902353, lat: 14.92, lng: 62.55, status: 'Active', deployYear: 2023, type: 'BCG', profiles: 45 },
  { id: 'A010', wmo: 2902354, lat: 22.18, lng: 68.04, status: 'Active', deployYear: 2022, type: 'BCG', profiles: 85 },
  { id: 'A011', wmo: 2902355, lat: 12.77, lng: 67.45, status: 'Active', deployYear: 2021, type: 'BCG', profiles: 125 },
  { id: 'A012', wmo: 2902356, lat: 18.95, lng: 61.34, status: 'Active', deployYear: 2022, type: 'BCG', profiles: 80 },
  { id: 'A013', wmo: 2902357, lat: 15.66, lng: 70.21, status: 'Active', deployYear: 2020, type: 'BCG', profiles: 155 },
  { id: 'A015', wmo: 2902359, lat: 9.84, lng: 72.43, status: 'Active', deployYear: 2023, type: 'BCG', profiles: 50 },
  { id: 'A016', wmo: 2902360, lat: 19.32, lng: 67.01, status: 'Active', deployYear: 2022, type: 'BCG', profiles: 90 },
  { id: 'A017', wmo: 2902361, lat: 12.45, lng: 63.56, status: 'Active', deployYear: 2021, type: 'BCG', profiles: 115 },
  { id: 'A018', wmo: 2902362, lat: 21.55, lng: 69.13, status: 'Inactive', deployYear: 2020, type: 'BCG', profiles: 185 },
  { id: 'A019', wmo: 2902363, lat: 10.91, lng: 71.72, status: 'Active', deployYear: 2023, type: 'BCG', profiles: 40 },
  { id: 'A020', wmo: 2902364, lat: 13.88, lng: 60.21, status: 'Active', deployYear: 2022, type: 'BCG', profiles: 80 },
  { id: 'A022', wmo: 2902366, lat: 16.34, lng: 66.78, status: 'Active', deployYear: 2022, type: 'BCG', profiles: 75 },
  { id: 'A023', wmo: 2902367, lat: 11.45, lng: 68.34, status: 'Active', deployYear: 2020, type: 'BCG', profiles: 150 },
  { id: 'A024', wmo: 2902368, lat: 20.22, lng: 59.56, status: 'Inactive', deployYear: 2019, type: 'BCG', profiles: 200 },
  { id: 'A025', wmo: 2902369, lat: 8.95, lng: 70.67, status: 'Active', deployYear: 2023, type: 'BCG', profiles: 45 },
  { id: 'A026', wmo: 2902370, lat: 14.78, lng: 61.89, status: 'Active', deployYear: 2022, type: 'BCG', profiles: 85 },
  { id: 'A027', wmo: 2902371, lat: 19.67, lng: 69.88, status: 'Active', deployYear: 2021, type: 'BCG', profiles: 110 },
  { id: 'A028', wmo: 2902372, lat: 10.45, lng: 55.92, status: 'Inactive', deployYear: 2020, type: 'BCG', profiles: 180 },
  { id: 'A029', wmo: 2902373, lat: 12.99, lng: 64.12, status: 'Active', deployYear: 2023, type: 'BCG', profiles: 35 },
  { id: 'A030', wmo: 2902374, lat: 21.43, lng: 62.67, status: 'Active', deployYear: 2022, type: 'BCG', profiles: 75 },
];


// Dummy trajectory data for float WMO 27845
// Path is a short, curved arc in the Arabian Sea near Mumbai, avoiding land
const trajectoryData = [
  [20.50, 68.20], // Starting point in Arabian Sea (north)
  [20.30, 68.35], // Southeast curve begins
  [20.05, 68.55], // Continue southeast
  [19.80, 68.80], // More southeast
  [19.50, 69.10], // Continuing curve
  [19.20, 69.45], // Southeast direction
  [18.95, 69.75], // Continue curving
  [18.70, 70.05], // More eastward
  [18.50, 70.30], // Curve continues east
  [18.35, 70.60], // Further east
  [18.25, 70.95], // Eastward movement
  [18.20, 71.30], // Continue east
  [18.22, 71.65], // Slight northeast turn
  [18.30, 72.00], // Northeast direction
  [18.45, 72.25], // Continue northeast
  [18.65, 72.45], // More northeast
  [18.90, 72.60], // Final approach
  [19.20, 72.70], // End point in Arabian Sea
];


const trajectoryFloat = {
  id: 'T001',
  wmo: 27845,
  lat: trajectoryData[trajectoryData.length - 1][0], // last lat
  lng: trajectoryData[trajectoryData.length - 1][1], // last lng
  status: 'Active',
  deployYear: 2020,
  type: 'Argo',
  profiles: 175,
};



// Dummy chart data
const generateChartData = (label: string, color: string) => {
  const labels = ['0m', '200m', '400m', '600m', '800m', '1000m', '1200m', '1400m', '1600m', '1800m', '2000m'];
  const data = Array.from({ length: 11 }, () => Math.random() * 10 + 20); // Random data between 20-30
  
  return {
    labels,
    datasets: [
      {
        label,
        data,
        borderColor: color,
        backgroundColor: color + '33', // Add transparency
        tension: 0.3,
      },
    ],
  };
};

const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
  },
  scales: {
    y: {
      beginAtZero: false,
    },
  },
};

// Map component to fix rendering issues
const MapComponent = ({ children }: { children: React.ReactNode }) => {
  const map = useMap();
  
  useEffect(() => {
    // Force map to invalidate size after component mounts
    setTimeout(() => {
      map.invalidateSize();
    }, 100);
  }, [map]);
  
  return <>{children}</>;
};

// CSS for animations - added for float card effects
const floatCardAnimation = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .float-card {
    animation: fadeIn 0.5s ease-out forwards;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    opacity: 0;
  }
  
  .float-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  }

  .chart-container {
    transition: all 0.3s ease;
    opacity: 1;
  }
`;

const ExplorePage: React.FC = () => {
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
  const [visibleFloats, setVisibleFloats] = useState<any[]>([]);
  const [showTrajectory, setShowTrajectory] = useState(false);
  const [selectedFloatDetails, setSelectedFloatDetails] = useState<any[]>([]);
  const [showGraphs, setShowGraphs] = useState(false);
  const [icons, setIcons] = useState<{ yellowCandleIcon: L.DivIcon; greenCandleIcon: L.DivIcon } | null>(null);
  const [queryInput, setQueryInput] = useState<string>("");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  
  // Initialize icons after component mounts
  useEffect(() => {
    setIcons(createIcons());
  }, []);
  
  // Temperature chart data
  const temperatureData = generateChartData('Temperature (°C)', '#ff6384');
  
  // Pressure chart data
  const pressureData = generateChartData('Pressure (dbar)', '#36a2eb');
  
  // Salinity chart data
  const salinityData = generateChartData('Salinity (psu)', '#4bc0c0');

  // Handle question selection
  const handleQuestionClick = (questionIndex: number) => {
    setSelectedQuestion(questionIndex);
    setShowGraphs(false);
    
    if (questionIndex === 0) {
      // Question 1: Mumbai floats
      setVisibleFloats(mumbaiFloats);
      setShowTrajectory(false);
      setSelectedFloatDetails(mumbaiFloats.slice(0, 5));
    } else if (questionIndex === 1) {
      // Question 2: Arabic sea BCG floats
      setVisibleFloats(arabicSeaBCGFloats);
      setShowTrajectory(false);
      setSelectedFloatDetails(arabicSeaBCGFloats.slice(0, 5));
    } else if (questionIndex === 2) {
      // Question 3: Float trajectory
      setVisibleFloats([trajectoryFloat]);
      setShowTrajectory(true);
      setSelectedFloatDetails([trajectoryFloat]);
    }
  };

  // Handle graph button click
  const handleGraphClick = () => {
    setShowGraphs(!showGraphs);
  };
  
  // Handle close graphs
  const handleCloseGraphs = () => {
    setShowGraphs(false);
  };
  
  // Handle query submission
  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (queryInput.trim()) {
      // Process the query - for now just use the first question as a demo
      handleQuestionClick(0);
      setQueryInput("");
    }
  };

  // Extended trajectory data for WMO 27845 (from Surat to Bangalore)
  const extendedTrajectoryData = [
    ...trajectoryData,
  // [20.50, 68.20], // Starting point in Arabian Sea (north)
  // [20.30, 68.35], // Southeast curve begins
  // [20.05, 68.55], // Continue southeast
  // [19.80, 68.80], // More southeast
  // [19.50, 69.10], // Continuing curve
  // [19.20, 69.45], // Southeast direction
  // [18.95, 69.75], // Continue curving
  // [18.70, 70.05], // More eastward
  // [18.50, 70.30], // Curve continues east
  // [18.35, 70.60], // Further east
  // [18.25, 70.95], // Eastward movement
  // [18.20, 71.30], // Continue east
  // [18.22, 71.65], // Slight northeast turn
  // [18.30, 72.00], // Northeast direction
  // [18.45, 72.25], // Continue northeast
  // [18.65, 72.45], // More northeast
  // [18.90, 72.60], // Final approach
  // [19.20, 72.70], // End point in Arabian Sea
];
  return (
    <div className="flex flex-col h-screen dark:bg-slate-900 transition-colors duration-300">
      <div className="flex flex-1 overflow-hidden">
        {/* Map section (75% width) */}
        <div className="w-3/4 h-full relative">
          <MapContainer
            center={[20.5937, 78.9629]} // Center of India
            zoom={5}
            style={{ height: '100%', width: '100%' }}
            className="dark:invert-[0.85] dark:contrast-[1.1] dark:hue-rotate-[180deg]"
          >
            <MapComponent>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* Display visible floats only if icons are loaded */}
              {icons && visibleFloats.map((float) => (
                <Marker
                  key={float.id}
                  position={[float.lat, float.lng]}
                  icon={float.type === 'BCG' ? icons.greenCandleIcon : icons.yellowCandleIcon}
                >
                  <Popup>
                    <div>
                      <h3 className="font-bold">Float {float.wmo}</h3>
                      <p>Type: {float.type}</p>
                      <p>Status: {float.status}</p>
                      <p>Deployed: {float.deployYear}</p>
                      <p>Profiles: {float.profiles}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
              
              {/* Display trajectory if selected */}
              {showTrajectory && (
                <Polyline
                  positions={extendedTrajectoryData}
                  color="red"
                  weight={3}
                  opacity={0.7}
                />
              )}
            </MapComponent>
          </MapContainer>
        </div>
        
        {/* Chatbox section (25% width) */}
        <div className="w-1/4 bg-gray-100 dark:bg-slate-800 p-4 flex flex-col transition-colors duration-300">
          <h2 className="text-xl font-bold mb-4 dark:text-white">Explore Argo Floats</h2>
          
          {/* Query input */}
          <form onSubmit={handleQuerySubmit} className="mb-4">
            <div className="flex items-center">
              <input
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Ask about Argo floats..."
                className="flex-grow p-2 border border-gray-300 dark:border-gray-600 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white transition-colors duration-300"
              />
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-r transition-colors duration-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </form>
          
          <h3 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Suggested Questions:</h3>
          
          <div 
            className={`bg-white dark:bg-slate-700 rounded-lg shadow p-4 mb-4 cursor-pointer hover:bg-blue-50 dark:hover:bg-slate-600 transition-all duration-300 ${selectedQuestion === 0 ? 'border-l-4 border-blue-500' : ''}`}
            onClick={() => handleQuestionClick(0)}
          >
            <p className="font-medium dark:text-white">What are the nearest argo floats to Mumbai?</p>
          </div>
          
          <div 
            className={`bg-white dark:bg-slate-700 rounded-lg shadow p-4 mb-4 cursor-pointer hover:bg-blue-50 dark:hover:bg-slate-600 transition-all duration-300 ${selectedQuestion === 1 ? 'border-l-4 border-blue-500' : ''}`}
            onClick={() => handleQuestionClick(1)}
          >
            <p className="font-medium dark:text-white">What are the active BCG floats in Arabic sea?</p>
          </div>
          
          <div 
            className={`bg-white dark:bg-slate-700 rounded-lg shadow p-4 mb-4 cursor-pointer hover:bg-blue-50 dark:hover:bg-slate-600 transition-all duration-300 ${selectedQuestion === 2 ? 'border-l-4 border-blue-500' : ''}`}
            onClick={() => handleQuestionClick(2)}
          >
            <p className="font-medium dark:text-white">Show me the trajectory of float with WMO 27845</p>
          </div>
        </div>
      </div>
      
      {/* Float details section */}
      {selectedFloatDetails.length > 0 && (
        <div className="bg-gray-50 p-4 animate-fadeIn">
          <h2 className="text-xl font-bold mb-4">Float Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {selectedFloatDetails.map((float, index) => (
              <div 
                key={float.id} 
                className="bg-white dark:bg-slate-700 rounded-lg shadow-md p-4 border border-gray-100 dark:border-gray-600 hover:shadow-lg transition-all duration-300 float-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="font-bold text-lg text-blue-600 dark:text-blue-400">WMO {float.wmo}</h3>
                <p><span className="font-medium dark:text-white">Status:</span> 
                  <span className={`ml-1 ${float.status === 'Active' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {float.status}
                  </span>
                </p>
                <p><span className="font-medium dark:text-white">Deployed:</span> <span className="dark:text-gray-300">{float.deployYear}</span></p>
                <p><span className="font-medium dark:text-white">Type:</span> <span className="dark:text-gray-300">{float.type}</span></p>
                <p><span className="font-medium dark:text-white">Profiles:</span> <span className="dark:text-gray-300">{float.profiles}</span></p>
                
                {index === 0 && (
                  <button
                    onClick={handleGraphClick}
                    className="mt-2 bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded text-sm transition-colors duration-300"
                  >
                    View Graphs
                  </button>
                )}
                
                {index !== 0 && (
                  <button
                    className="mt-2 bg-gray-300 text-gray-700 py-1 px-3 rounded text-sm cursor-not-allowed"
                  >
                    View Graphs
                  </button>
                )}
              </div>
            ))}
          </div>
          
          {/* Graphs section */}
          {showGraphs && (
            <div className="mt-6 animate-fadeIn">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Float Graphs - WMO {selectedFloatDetails[0]?.wmo}</h2>
                <button 
                  onClick={handleCloseGraphs}
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100 hover:shadow-lg transition-shadow duration-300 chart-container">
                  <h3 className="font-bold mb-3 text-pink-600">Temperature Profile</h3>
                  <div style={{ height: "250px" }}>
                    <Line options={{...chartOptions, maintainAspectRatio: false}} data={temperatureData} />
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100 hover:shadow-lg transition-shadow duration-300 chart-container">
                  <h3 className="font-bold mb-3 text-blue-600">Pressure Profile</h3>
                  <div style={{ height: "250px" }}>
                    <Line options={{...chartOptions, maintainAspectRatio: false}} data={pressureData} />
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100 hover:shadow-lg transition-shadow duration-300 chart-container">
                  <h3 className="font-bold mb-3 text-teal-600">Salinity Profile</h3>
                  <div style={{ height: "250px" }}>
                    <Line options={{...chartOptions, maintainAspectRatio: false}} data={salinityData} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        
        .float-card {
          animation: fadeIn 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default ExplorePage;