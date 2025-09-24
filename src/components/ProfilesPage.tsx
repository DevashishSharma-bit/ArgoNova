import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Info, Download, Filter, ChevronDown, ChevronUp, Map } from 'lucide-react';

// Dummy float IDs
const dummyFloats = [
  { id: "WMO_6901234", name: "North Atlantic Float" },
  { id: "WMO_6905678", name: "South Pacific Float" },
  { id: "WMO_6909012", name: "Indian Ocean Float" },
  { id: "WMO_6903456", name: "Mediterranean Float" },
  { id: "WMO_6907890", name: "Southern Ocean Float" },
  { id: "WMO_6902345", name: "Arctic Float" }
];

// Static data for each float
const floatData = {
  "WMO_6901234": {
    temperatureData: [
      { depth: 0, temp: 28.5 },
      { depth: 10, temp: 28.3 },
      { depth: 20, temp: 27.8 },
      { depth: 30, temp: 26.5 },
      { depth: 50, temp: 24.2 },
      { depth: 75, temp: 22.1 },
      { depth: 100, temp: 19.8 },
      { depth: 150, temp: 16.3 },
      { depth: 200, temp: 14.1 },
      { depth: 300, temp: 11.2 },
      { depth: 400, temp: 9.5 },
      { depth: 500, temp: 8.2 },
      { depth: 750, temp: 6.4 },
      { depth: 1000, temp: 4.8 },
    ],
    pressureData: [
      { month: 'Jan', pressure: 1013 },
      { month: 'Feb', pressure: 1014 },
      { month: 'Mar', pressure: 1012 },
      { month: 'Apr', pressure: 1011 },
      { month: 'May', pressure: 1010 },
      { month: 'Jun', pressure: 1009 },
      { month: 'Jul', pressure: 1008 },
      { month: 'Aug', pressure: 1007 },
      { month: 'Sep', pressure: 1009 },
      { month: 'Oct', pressure: 1010 },
      { month: 'Nov', pressure: 1012 },
      { month: 'Dec', pressure: 1013 },
    ],
    salinityData: [
      { depth: 0, salinity: 35.1 },
      { depth: 50, salinity: 35.3 },
      { depth: 100, salinity: 35.5 },
      { depth: 200, salinity: 35.7 },
      { depth: 300, salinity: 35.8 },
      { depth: 400, salinity: 35.9 },
      { depth: 500, salinity: 36.0 },
      { depth: 750, salinity: 36.1 },
      { depth: 1000, salinity: 36.2 },
    ],
    pieData: [
      { name: 'Temperature', value: 35 },
      { name: 'Salinity', value: 25 },
      { name: 'Pressure', value: 20 },
      { name: 'Oxygen', value: 20 }
    ]
  },
  "WMO_6905678": {
    temperatureData: [
      { depth: 0, temp: 26.2 },
      { depth: 10, temp: 26.0 },
      { depth: 20, temp: 25.5 },
      { depth: 30, temp: 24.8 },
      { depth: 50, temp: 22.3 },
      { depth: 75, temp: 20.1 },
      { depth: 100, temp: 18.2 },
      { depth: 150, temp: 15.7 },
      { depth: 200, temp: 13.5 },
      { depth: 300, temp: 10.8 },
      { depth: 400, temp: 8.9 },
      { depth: 500, temp: 7.6 },
      { depth: 750, temp: 5.9 },
      { depth: 1000, temp: 4.2 },
    ],
    pressureData: [
      { month: 'Jan', pressure: 1010 },
      { month: 'Feb', pressure: 1011 },
      { month: 'Mar', pressure: 1009 },
      { month: 'Apr', pressure: 1008 },
      { month: 'May', pressure: 1007 },
      { month: 'Jun', pressure: 1006 },
      { month: 'Jul', pressure: 1005 },
      { month: 'Aug', pressure: 1004 },
      { month: 'Sep', pressure: 1006 },
      { month: 'Oct', pressure: 1007 },
      { month: 'Nov', pressure: 1009 },
      { month: 'Dec', pressure: 1010 },
    ],
    salinityData: [
      { depth: 0, salinity: 34.8 },
      { depth: 50, salinity: 35.0 },
      { depth: 100, salinity: 35.2 },
      { depth: 200, salinity: 35.4 },
      { depth: 300, salinity: 35.5 },
      { depth: 400, salinity: 35.6 },
      { depth: 500, salinity: 35.7 },
      { depth: 750, salinity: 35.8 },
      { depth: 1000, salinity: 35.9 },
    ],
    pieData: [
      { name: 'Temperature', value: 30 },
      { name: 'Salinity', value: 30 },
      { name: 'Pressure', value: 15 },
      { name: 'Oxygen', value: 25 }
    ]
  },
  "WMO_6909012": {
    temperatureData: [
      { depth: 0, temp: 29.8 },
      { depth: 10, temp: 29.5 },
      { depth: 20, temp: 28.9 },
      { depth: 30, temp: 27.6 },
      { depth: 50, temp: 25.7 },
      { depth: 75, temp: 23.4 },
      { depth: 100, temp: 21.2 },
      { depth: 150, temp: 17.8 },
      { depth: 200, temp: 15.3 },
      { depth: 300, temp: 12.6 },
      { depth: 400, temp: 10.2 },
      { depth: 500, temp: 8.9 },
      { depth: 750, temp: 6.8 },
      { depth: 1000, temp: 5.1 },
    ],
    pressureData: [
      { month: 'Jan', pressure: 1008 },
      { month: 'Feb', pressure: 1009 },
      { month: 'Mar', pressure: 1007 },
      { month: 'Apr', pressure: 1006 },
      { month: 'May', pressure: 1005 },
      { month: 'Jun', pressure: 1004 },
      { month: 'Jul', pressure: 1003 },
      { month: 'Aug', pressure: 1002 },
      { month: 'Sep', pressure: 1004 },
      { month: 'Oct', pressure: 1005 },
      { month: 'Nov', pressure: 1007 },
      { month: 'Dec', pressure: 1008 },
    ],
    salinityData: [
      { depth: 0, salinity: 35.4 },
      { depth: 50, salinity: 35.6 },
      { depth: 100, salinity: 35.8 },
      { depth: 200, salinity: 36.0 },
      { depth: 300, salinity: 36.1 },
      { depth: 400, salinity: 36.2 },
      { depth: 500, salinity: 36.3 },
      { depth: 750, salinity: 36.4 },
      { depth: 1000, salinity: 36.5 },
    ],
    pieData: [
      { name: 'Temperature', value: 40 },
      { name: 'Salinity', value: 20 },
      { name: 'Pressure', value: 25 },
      { name: 'Oxygen', value: 15 }
    ]
  },
  "WMO_6903456": {
    temperatureData: [
      { depth: 0, temp: 24.5 },
      { depth: 10, temp: 24.3 },
      { depth: 20, temp: 23.8 },
      { depth: 30, temp: 22.5 },
      { depth: 50, temp: 20.2 },
      { depth: 75, temp: 18.1 },
      { depth: 100, temp: 16.8 },
      { depth: 150, temp: 14.3 },
      { depth: 200, temp: 13.1 },
      { depth: 300, temp: 11.2 },
      { depth: 400, temp: 9.5 },
      { depth: 500, temp: 8.2 },
      { depth: 750, temp: 6.4 },
      { depth: 1000, temp: 4.8 },
    ],
    pressureData: [
      { month: 'Jan', pressure: 1015 },
      { month: 'Feb', pressure: 1016 },
      { month: 'Mar', pressure: 1014 },
      { month: 'Apr', pressure: 1013 },
      { month: 'May', pressure: 1012 },
      { month: 'Jun', pressure: 1011 },
      { month: 'Jul', pressure: 1010 },
      { month: 'Aug', pressure: 1009 },
      { month: 'Sep', pressure: 1011 },
      { month: 'Oct', pressure: 1012 },
      { month: 'Nov', pressure: 1014 },
      { month: 'Dec', pressure: 1015 },
    ],
    salinityData: [
      { depth: 0, salinity: 38.1 },
      { depth: 50, salinity: 38.3 },
      { depth: 100, salinity: 38.5 },
      { depth: 200, salinity: 38.7 },
      { depth: 300, salinity: 38.8 },
      { depth: 400, salinity: 38.9 },
      { depth: 500, salinity: 39.0 },
      { depth: 750, salinity: 39.1 },
      { depth: 1000, salinity: 39.2 },
    ],
    pieData: [
      { name: 'Temperature', value: 25 },
      { name: 'Salinity', value: 35 },
      { name: 'Pressure', value: 20 },
      { name: 'Oxygen', value: 20 }
    ]
  },
  "WMO_6907890": {
    temperatureData: [
      { depth: 0, temp: 5.5 },
      { depth: 10, temp: 5.3 },
      { depth: 20, temp: 4.8 },
      { depth: 30, temp: 4.5 },
      { depth: 50, temp: 4.2 },
      { depth: 75, temp: 3.1 },
      { depth: 100, temp: 2.8 },
      { depth: 150, temp: 2.3 },
      { depth: 200, temp: 2.1 },
      { depth: 300, temp: 1.8 },
      { depth: 400, temp: 1.5 },
      { depth: 500, temp: 1.2 },
      { depth: 750, temp: 0.9 },
      { depth: 1000, temp: 0.6 },
    ],
    pressureData: [
      { month: 'Jan', pressure: 980 },
      { month: 'Feb', pressure: 982 },
      { month: 'Mar', pressure: 985 },
      { month: 'Apr', pressure: 988 },
      { month: 'May', pressure: 990 },
      { month: 'Jun', pressure: 992 },
      { month: 'Jul', pressure: 991 },
      { month: 'Aug', pressure: 989 },
      { month: 'Sep', pressure: 987 },
      { month: 'Oct', pressure: 985 },
      { month: 'Nov', pressure: 983 },
      { month: 'Dec', pressure: 981 },
    ],
    salinityData: [
      { depth: 0, salinity: 34.1 },
      { depth: 50, salinity: 34.2 },
      { depth: 100, salinity: 34.3 },
      { depth: 200, salinity: 34.4 },
      { depth: 300, salinity: 34.5 },
      { depth: 400, salinity: 34.6 },
      { depth: 500, salinity: 34.7 },
      { depth: 750, salinity: 34.8 },
      { depth: 1000, salinity: 34.9 },
    ],
    pieData: [
      { name: 'Temperature', value: 15 },
      { name: 'Salinity', value: 25 },
      { name: 'Pressure', value: 30 },
      { name: 'Oxygen', value: 30 }
    ]
  },
  "WMO_6902345": {
    temperatureData: [
      { depth: 0, temp: 2.5 },
      { depth: 10, temp: 2.3 },
      { depth: 20, temp: 1.8 },
      { depth: 30, temp: 1.5 },
      { depth: 50, temp: 1.2 },
      { depth: 75, temp: 0.9 },
      { depth: 100, temp: 0.6 },
      { depth: 150, temp: 0.3 },
      { depth: 200, temp: 0.1 },
      { depth: 300, temp: -0.2 },
      { depth: 400, temp: -0.5 },
      { depth: 500, temp: -0.8 },
      { depth: 750, temp: -1.2 },
      { depth: 1000, temp: -1.5 },
    ],
    pressureData: [
      { month: 'Jan', pressure: 1000 },
      { month: 'Feb', pressure: 1002 },
      { month: 'Mar', pressure: 1004 },
      { month: 'Apr', pressure: 1006 },
      { month: 'May', pressure: 1008 },
      { month: 'Jun', pressure: 1010 },
      { month: 'Jul', pressure: 1008 },
      { month: 'Aug', pressure: 1006 },
      { month: 'Sep', pressure: 1004 },
      { month: 'Oct', pressure: 1002 },
      { month: 'Nov', pressure: 1001 },
      { month: 'Dec', pressure: 1000 },
    ],
    salinityData: [
      { depth: 0, salinity: 32.1 },
      { depth: 50, salinity: 32.3 },
      { depth: 100, salinity: 32.5 },
      { depth: 200, salinity: 32.7 },
      { depth: 300, salinity: 32.8 },
      { depth: 400, salinity: 32.9 },
      { depth: 500, salinity: 33.0 },
      { depth: 750, salinity: 33.1 },
      { depth: 1000, salinity: 33.2 },
    ],
    pieData: [
      { name: 'Temperature', value: 20 },
      { name: 'Salinity', value: 20 },
      { name: 'Pressure', value: 35 },
      { name: 'Oxygen', value: 25 }
    ]
  }
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

export default function ProfilesPage() {
  const [selectedFloat, setSelectedFloat] = useState('WMO_6901234');
  // All sections are now displayed simultaneously
  const [expandedSection, setExpandedSection] = useState('all');
  
  // Get the data for the selected float
  const currentFloatData = floatData[selectedFloat as keyof typeof floatData];
  
  // This function is kept for compatibility but no longer used for toggling
  const toggleSection = (section: string) => {
    // All sections remain visible
    setExpandedSection('all');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 p-6 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Profile Viewer</h1>
          <div className="flex space-x-3">
            <select 
              value={selectedFloat}
              onChange={(e) => setSelectedFloat(e.target.value)}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm focus:border-primary-500 focus:ring-primary-500 transition-colors"
            >
              {dummyFloats.map(float => (
                <option key={float.id} value={float.id}>{float.id} - {float.name}</option>
              ))}
            </select>
            <button
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg flex items-center transition-colors"
              onClick={() => {
              // Simulate file download
              const dataStr = JSON.stringify(currentFloatData, null, 2);
              const blob = new Blob([dataStr], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = `${selectedFloat}_profile.json`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
              }}
            >
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center">
                <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
                Temperature Profile
              </h2>
            </div>
            
            {(
              <>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={currentFloatData.temperatureData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                      <XAxis 
                        dataKey="depth" 
                        label={{ value: 'Depth (m)', position: 'insideBottomRight', offset: -10 }}
                        stroke="#64748b"
                      />
                      <YAxis 
                        label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }}
                        stroke="#64748b"
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(30, 41, 59, 0.8)', 
                          border: 'none', 
                          borderRadius: '8px',
                          color: '#f8fafc'
                        }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="temp" 
                        stroke="#3b82f6" 
                        strokeWidth={3}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6, stroke: '#1e40af', strokeWidth: 2 }}
                        isAnimationActive={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                
                {/* Explanation section for temperature profile */}
                <div className="mt-4 p-3 bg-blue-50 dark:bg-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                  <p>This graph shows the temperature profile of the selected float at different depths. Temperature typically decreases with depth, with the most rapid changes occurring in the thermocline zone.</p>
                </div>
              </>
            )}
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center">
                <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
                Salinity Profile
              </h2>
            </div>
            
            {(
              <>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={currentFloatData.salinityData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                      <XAxis 
                        dataKey="depth" 
                        label={{ value: 'Depth (m)', position: 'insideBottomRight', offset: -10 }}
                        stroke="#64748b"
                      />
                      <YAxis 
                        label={{ value: 'Salinity (PSU)', angle: -90, position: 'insideLeft' }}
                        domain={[35, 36.5]}
                        stroke="#64748b"
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(30, 41, 59, 0.8)', 
                          border: 'none', 
                          borderRadius: '8px',
                          color: '#f8fafc'
                        }} 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="salinity" 
                        stroke="#10b981" 
                        fill="url(#salinityGradient)" 
                        strokeWidth={3}
                        isAnimationActive={false}
                      />
                      <defs>
                        <linearGradient id="salinityGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 p-3 bg-green-50 dark:bg-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                  <p>This graph shows the salinity profile of the selected float. Salinity varies with depth and is influenced by factors such as evaporation, precipitation, and ocean currents.</p>
                </div>
              </>
            )}
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center">
                <span className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></span>
                Pressure Trends
              </h2>
            </div>
            
            {(
              <>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={currentFloatData.pressureData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                      <XAxis dataKey="month" stroke="#64748b" />
                      <YAxis 
                        label={{ value: 'Pressure (hPa)', angle: -90, position: 'insideLeft' }}
                        domain={[1000, 1020]}
                        stroke="#64748b"
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(30, 41, 59, 0.8)', 
                          border: 'none', 
                          borderRadius: '8px',
                          color: '#f8fafc'
                        }} 
                      />
                      <Bar 
                        dataKey="pressure" 
                        fill="#eab308" 
                        radius={[4, 4, 0, 0]}
                        isAnimationActive={false}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                  <p className="flex items-start">
                    <Info className="w-4 h-4 mr-2 mt-0.5 text-yellow-500" />
                    Seasonal pressure variations show higher values during winter months and lower during summer.
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white flex items-center">
                <span className="w-3 h-3 rounded-full bg-purple-500 mr-2"></span>
                Float Distribution
              </h2>
            </div>
            
            {(
              <>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={currentFloatData.pieData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={100}
                        innerRadius={60}
                        fill="#8884d8"
                        dataKey="value"
                        isAnimationActive={false}
                        label={(props: any) =>
                          `${props.name}: ${(props.value / currentFloatData.pieData.reduce((acc, curr) => acc + curr.value, 0) * 100).toFixed(0)}%`
                        }
                      >
                        {currentFloatData.pieData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value) => [`${value}%`, 'Percentage']}
                        contentStyle={{ 
                          backgroundColor: 'rgba(30, 41, 59, 0.8)', 
                          border: 'none', 
                          borderRadius: '8px',
                          color: '#f8fafc'
                        }}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 p-3 bg-purple-50 dark:bg-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                  <p>This pie chart shows the distribution of float measurements across different ocean regions. The percentages represent the proportion of data collected in each region by this float.</p>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Float Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Float ID:</span>
                <span className="font-medium text-slate-900 dark:text-white">{selectedFloat}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Deployment Date:</span>
                <span className="font-medium text-slate-900 dark:text-white">2023-06-15</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Last Profile:</span>
                <span className="font-medium text-slate-900 dark:text-white">2024-01-15</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Total Profiles:</span>
                <span className="font-medium text-slate-900 dark:text-white">145</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Status:</span>
                <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs font-medium">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Data Quality:</span>
                <span className="font-medium text-slate-900 dark:text-white">Good</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Location:</span>
                <span className="font-medium text-slate-900 dark:text-white">-20.5°N, 57.8°E</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Ocean Basin:</span>
                <span className="font-medium text-slate-900 dark:text-white">Indian Ocean</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 dark:text-slate-400">View on Map:</span>
                <button className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 flex items-center">
                  <Map className="w-4 h-4 mr-1" />
                  <span>Open</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}