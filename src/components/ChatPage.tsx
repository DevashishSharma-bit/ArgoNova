import React, { useState, useContext } from 'react';
import { Send, MessageCircle, Bot, User, Sparkles, BarChart3, Map, Database, Circle, ExternalLink } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  actions?: Array<{ type: string; label: string; data?: any }>;
  showDataDetails?: boolean;
}

export default function ChatPage() {
// Remove unused darkMode context since it's handled by Tailwind dark mode classes
  const navigate = useNavigate();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Hello! I'm your Argo data assistant. I can help you explore ocean profiles, analyze temperature and salinity data, and answer questions about our dataset. What would you like to know?",
      timestamp: new Date(),
      showDataDetails: false,
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const suggestedQueries = [
    "Show me temperature profiles from the Indian Ocean",
    "Compare salinity between Atlantic and Pacific",
    "Find floats with biogeochemical sensors",
    "What's the temperature trend at 500m depth?",
    "Show recent float deployments",
    "Export data for Madagascar region"
  ];

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        {
          content: "I found 47 temperature profiles from the Indian Ocean region. The data shows interesting seasonal variations with surface temperatures ranging from 24-29°C. Here's what the analysis reveals:",
          actions: [
            { type: 'data', label: 'Data', data: {
              floatId: 'F2901234',
              latitude: 19.0760,
              longitude: 72.8777,
              depth: 500,
              temperature: 24.5,
              salinity: 35.2,
              oxygen: 4.8,
              timestamp: '2023-10-15T14:30:00Z'
            }}
          ]
        },
        {
          content: "Based on the latest Argo data, I can see clear differences in salinity patterns. The Atlantic Ocean shows higher average salinity (35.2 PSU) compared to the Pacific (34.8 PSU). This is consistent with global circulation patterns.",
          actions: [
            { type: 'data', label: 'Data', data: {
              floatId: 'F2901235',
              latitude: 20.1760,
              longitude: 72.9777,
              depth: 750,
              temperature: 22.8,
              salinity: 35.4,
              oxygen: 4.5,
              timestamp: '2023-10-12T09:15:00Z'
            }}
          ]
        },
        {
          content: "I found 12 active floats with biogeochemical sensors (BGC-Argo) currently operating. These sensors measure oxygen, pH, nitrate, and chlorophyll-a concentrations.",
          actions: [
            { type: 'data', label: 'Data', data: {
              floatId: 'F2901236',
              latitude: 18.9760,
              longitude: 72.7777,
              depth: 300,
              temperature: 26.2,
              salinity: 34.9,
              oxygen: 5.1,
              pH: 8.1,
              nitrate: 2.3,
              chlorophyll: 0.8,
              timestamp: '2023-10-18T11:45:00Z'
            }}
          ]
        }
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: randomResponse.content,
        timestamp: new Date(),
        actions: randomResponse.actions
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestedQuery = (query: string) => {
    setInputValue(query);
  };

  const handleAction = (messageId: string, action: { type: string; label: string; data?: any }) => {
    // Handle different action types
    console.log('Action clicked:', action);
    
    // Toggle data details for the specific message
    if (action.type === 'data') {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === messageId 
            ? { ...msg, showDataDetails: !msg.showDataDetails } 
            : msg
        )
      );
    }
  };
  
  const navigateToExplore = () => {
    navigate('/explore');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="flex h-screen">
        {/* Chat History Sidebar */}
        <div className="w-80 bg-white dark:bg-slate-800 shadow-lg border-r border-slate-200 dark:border-slate-700 transition-colors duration-300">
          <div className="p-6 border-b border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center transition-colors duration-300">
              <MessageCircle className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" />
              Chat History
            </h2>
          </div>
          
          <div className="p-4">
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors mb-4">
              New Conversation
            </button>
            
            <div className="space-y-2">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-800 transition-colors duration-300">
                <div className="font-medium text-slate-900 dark:text-slate-100 text-sm mb-1 transition-colors duration-300">Current Session</div>
                <div className="text-slate-600 dark:text-slate-400 text-xs transition-colors duration-300">Started just now</div>
              </div>
              
              <div className="p-3 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg cursor-pointer transition-colors duration-300">
                <div className="font-medium text-slate-700 dark:text-slate-300 text-sm mb-1 transition-colors duration-300">Indian Ocean Analysis</div>
                <div className="text-slate-500 dark:text-slate-400 text-xs transition-colors duration-300">Yesterday</div>
              </div>
              
              <div className="p-3 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg cursor-pointer transition-colors duration-300">
                <div className="font-medium text-slate-700 dark:text-slate-300 text-sm mb-1 transition-colors duration-300">Temperature Trends</div>
                <div className="text-slate-500 dark:text-slate-400 text-xs transition-colors duration-300">2 days ago</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50 dark:bg-slate-900">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start space-x-3 ${
                  message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.type === 'user' 
                    ? 'bg-slate-600' 
                    : 'bg-gradient-to-br from-blue-500 to-cyan-500'
                }`}>
                  {message.type === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                
                <div className={`max-w-3xl ${message.type === 'user' ? 'text-right' : ''}`}>
                  <div className={`inline-block p-4 rounded-xl shadow-sm ${
                    message.type === 'user'
                      ? 'bg-slate-600 text-white'
                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 dark:text-white'
                  }`}>
                    <p className="leading-relaxed">{message.content}</p>
                  </div>
                  
                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message.actions.map((action, index) => (
                        <button
                          key={index}
                          onClick={() => handleAction(message.id, action)}
                          className="flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-2 rounded-lg text-sm hover:bg-blue-100 dark:hover:bg-blue-800/40 transition-colors border border-blue-200 dark:border-blue-800"
                        >
                          {action.type === 'chart' && <BarChart3 className="w-4 h-4" />}
                          {action.type === 'map' && <Map className="w-4 h-4" />}
                          {action.type === 'export' && <Database className="w-4 h-4" />}
                          {action.type === 'profile' && <BarChart3 className="w-4 h-4" />}
                          {action.type === 'catalog' && <Database className="w-4 h-4" />}
                          {action.type === 'comparison' && <BarChart3 className="w-4 h-4" />}
                          <span>{action.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 shadow-sm">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                    </div>
                    <span className="text-sm text-slate-500 dark:text-slate-400">Analyzing data...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Suggested Queries */}
          {messages.length <= 1 && (
            <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
              <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 flex items-center">
                <Sparkles className="w-4 h-4 mr-1" />
                Suggested Questions
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {suggestedQueries.map((query, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestedQuery(query)}
                    className="text-left p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors text-sm dark:text-slate-300"
                  >
                    {query}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message Input */}
          <div className="border-t border-slate-200 dark:border-slate-700 p-4 bg-white dark:bg-slate-800">
            <div className="flex space-x-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about ocean data, temperature profiles, float locations..."
                className="flex-1 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 focus:border-blue-500 focus:ring-blue-500 focus:ring-1 outline-none bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}