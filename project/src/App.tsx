import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Video, Headphones, Brain, Heart, Users, Shield, Award, TrendingUp, Moon, Sun, Smartphone, Monitor, Globe, Clock, Lock, Star, Play, BarChart3, CircleUser as UserCircle, Menu, X, Smile, Frown, Meh, Zap, Coffee, BookOpen, ChevronRight, Pause, Send } from 'lucide-react';
import Chatbot from './Chatbot';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showMoodTracker, setShowMoodTracker] = useState(false);
  const [selectedMood, setSelectedMood] = useState('');
  const [moodIntensity, setMoodIntensity] = useState(5);
  const [activities, setActivities] = useState([]);
  const [showThankYou, setShowThankYou] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);
  const [moodHistory, setMoodHistory] = useState([]);
  const [activeChatSession, setActiveChatSession] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isMeditationPlaying, setIsMeditationPlaying] = useState(false);
  const [meditationProgress, setMeditationProgress] = useState(0);
  const [currentMeditation, setCurrentMeditation] = useState(null);
  const meditationIntervalRef = useRef(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const moods = [
    { id: 'happy', icon: Smile, label: 'Happy', color: 'from-green-400 to-green-500' },
    { id: 'calm', icon: Heart, label: 'Calm', color: 'from-blue-400 to-blue-500' },
    { id: 'neutral', icon: Meh, label: 'Neutral', color: 'from-gray-400 to-gray-500' },
    { id: 'anxious', icon: Zap, label: 'Anxious', color: 'from-yellow-400 to-yellow-500' },
    { id: 'sad', icon: Frown, label: 'Sad', color: 'from-purple-400 to-purple-500' }
  ];

  const activityOptions = [
    { id: 'study', icon: BookOpen, label: 'Studying' },
    { id: 'exercise', icon: Zap, label: 'Exercise' },
    { id: 'social', icon: Users, label: 'Socializing' },
    { id: 'rest', icon: Moon, label: 'Resting' },
    { id: 'work', icon: Coffee, label: 'Working' }
  ];

  // Load mood history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('moodHistory');
    if (saved) {
      setMoodHistory(JSON.parse(saved));
    }
  }, []);

  // Cleanup meditation interval on unmount
  useEffect(() => {
    return () => {
      if (meditationIntervalRef.current) {
        clearInterval(meditationIntervalRef.current);
      }
    };
  }, []);

  const handleMoodSubmit = () => {
    if (!selectedMood) return;
    
    const moodEntry = {
      id: Date.now().toString(),
      mood: selectedMood,
      intensity: moodIntensity,
      activities: activities,
      date: new Date().toISOString()
    };

    const updatedHistory = [...moodHistory, moodEntry];
    setMoodHistory(updatedHistory);
    localStorage.setItem('moodHistory', JSON.stringify(updatedHistory));
    
    setShowThankYou(true);
  };

  const handleStartJourney = () => {
    setShowMoodTracker(true);
    setSelectedMood('');
    setMoodIntensity(5);
    setActivities([]);
    setShowThankYou(false);
  };

  const toggleActivity = (activityId) => {
    setActivities(prev => 
      prev.includes(activityId) 
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Mood Tracker Modal */}
      {showMoodTracker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 transform transition-all duration-300 relative">
            <button
              onClick={() => setShowMoodTracker(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            {!showThankYou ? (
              <>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">How are you feeling today?</h2>
                  <p className="text-gray-600">Your daily check-in helps us provide better support</p>
                </div>

                {/* Mood Selection */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Select your mood</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {moods.map((mood) => (
                      <button
                        key={mood.id}
                        onClick={() => setSelectedMood(mood.id)}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                          selectedMood === mood.id
                            ? 'border-purple-500 bg-purple-50'
                            : 'border-gray-200 hover:border-purple-300'
                        }`}
                      >
                        <div className={`w-8 h-8 bg-gradient-to-r ${mood.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
                          <mood.icon className="w-5 h-5 text-white" />
                        </div>
                        <p className="text-sm font-medium text-gray-700">{mood.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Intensity Slider */}
                {selectedMood && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Intensity Level</h3>
                    <div className="px-2">
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={moodIntensity}
                        onChange={(e) => setMoodIntensity(e.target.value)}
                        className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer slider"
                      />
                      <div className="flex justify-between text-sm text-gray-500 mt-2">
                        <span>Low</span>
                        <span className="font-semibold text-purple-600">{moodIntensity}/10</span>
                        <span>High</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Activities */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">What are you doing today?</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {activityOptions.map((activity) => (
                      <button
                        key={activity.id}
                        onClick={() => toggleActivity(activity.id)}
                        className={`p-3 rounded-xl border-2 transition-all duration-200 flex items-center gap-2 ${
                          activities.includes(activity.id)
                            ? 'border-purple-500 bg-purple-50'
                            : 'border-gray-200 hover:border-purple-300'
                        }`}
                      >
                        <activity.icon className="w-4 h-4 text-purple-500" />
                        <span className="text-sm font-medium text-gray-700">{activity.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowMoodTracker(false)}
                    className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200"
                  >
                    Skip for now
                  </button>
                  <button
                    onClick={handleMoodSubmit}
                    disabled={!selectedMood}
                    className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-200 ${
                      selectedMood
                        ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Submit
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank you!</h2>
                <p className="text-gray-600 mb-6">Your mood has been recorded. We're here to support you on your wellness journey.</p>
                <button
                  onClick={() => {
                    setShowMoodTracker(false);
                    setShowThankYou(false);
                  }}
                  className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-200"
                >
                  Back to Home
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Chat Counseling Modal */}
      {showChatModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`bg-white rounded-3xl shadow-2xl ${activeChatSession ? 'max-w-4xl w-full h-[80vh]' : 'max-w-2xl w-full'} transform transition-all duration-300 relative flex flex-col`}>
            <button
              onClick={() => {
                setShowChatModal(false);
                setActiveChatSession(null);
                setChatMessages([]);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>
            
            {!activeChatSession ? (
              <>
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Chat Counseling</h2>
                  <p className="text-gray-600">Connect with a licensed therapist via text messaging</p>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="bg-purple-50 rounded-xl p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Available Therapists</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                            <UserCircle className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Dr. Sarah Chen</p>
                            <p className="text-sm text-gray-600">Available now</p>
                          </div>
                        </div>
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                            <UserCircle className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Dr. Michael Rodriguez</p>
                            <p className="text-sm text-gray-600">Available in 15 min</p>
                          </div>
                        </div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowChatModal(false)}
                    className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setActiveChatSession('Dr. Sarah Chen');
                      setChatMessages([{
                        id: '1',
                        text: "Hello! I'm Dr. Sarah Chen. Thank you for reaching out. How can I help you today?",
                        sender: 'therapist',
                        timestamp: new Date()
                      }]);
                    }}
                    className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-200"
                  >
                    Start Chat Session
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col h-full">
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-t-3xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <UserCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{activeChatSession}</h3>
                      <p className="text-sm text-purple-100">Online • Typing...</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {msg.sender === 'therapist' && (
                        <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <UserCircle className="w-5 h-5 text-white" />
                        </div>
                      )}
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                          msg.sender === 'user'
                            ? 'bg-purple-500 text-white'
                            : 'bg-white text-gray-800 border border-gray-200'
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                      </div>
                      {msg.sender === 'user' && (
                        <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <UserCircle className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="p-4 border-t border-gray-200 bg-white rounded-b-3xl">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && chatInput.trim()) {
                          const userMsg = {
                            id: Date.now().toString(),
                            text: chatInput,
                            sender: 'user',
                            timestamp: new Date()
                          };
                          setChatMessages([...chatMessages, userMsg]);
                          setChatInput('');
                          
                          setTimeout(() => {
                            const therapistResponses = [
                              "I understand. Can you tell me more about that?",
                              "Thank you for sharing. How does that make you feel?",
                              "That sounds challenging. Let's explore that together.",
                              "I hear you. What do you think might help in this situation?",
                              "Your feelings are valid. Let's work through this step by step."
                            ];
                            const response = therapistResponses[Math.floor(Math.random() * therapistResponses.length)];
                            setChatMessages(prev => [...prev, {
                              id: (Date.now() + 1).toString(),
                              text: response,
                              sender: 'therapist',
                              timestamp: new Date()
                            }]);
                          }, 1000);
                        }
                      }}
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <button
                      onClick={() => {
                        if (!chatInput.trim()) return;
                        const userMsg = {
                          id: Date.now().toString(),
                          text: chatInput,
                          sender: 'user',
                          timestamp: new Date()
                        };
                        setChatMessages([...chatMessages, userMsg]);
                        setChatInput('');
                        
                        setTimeout(() => {
                          const therapistResponses = [
                            "I understand. Can you tell me more about that?",
                            "Thank you for sharing. How does that make you feel?",
                            "That sounds challenging. Let's explore that together.",
                            "I hear you. What do you think might help in this situation?",
                            "Your feelings are valid. Let's work through this step by step."
                          ];
                          const response = therapistResponses[Math.floor(Math.random() * therapistResponses.length)];
                          setChatMessages(prev => [...prev, {
                            id: (Date.now() + 1).toString(),
                            text: response,
                            sender: 'therapist',
                            timestamp: new Date()
                          }]);
                        }, 1000);
                      }}
                      className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-2 rounded-full hover:from-purple-600 hover:to-purple-700 transition-all duration-200"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Voice Counseling Modal */}
      {showVoiceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 transform transition-all duration-300 relative">
            <button
              onClick={() => setShowVoiceModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Voice Counseling</h2>
              <p className="text-gray-600">Connect with a licensed therapist via audio call</p>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="bg-purple-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Available Therapists</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                        <UserCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Dr. Emily Johnson</p>
                        <p className="text-sm text-gray-600">Available now</p>
                      </div>
                    </div>
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                        <UserCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Dr. James Wilson</p>
                        <p className="text-sm text-gray-600">Available in 30 min</p>
                      </div>
                    </div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowVoiceModal(false)}
                className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Starting voice session with Dr. Emily Johnson. This would initiate the audio call in a real application.');
                  setShowVoiceModal(false);
                }}
                className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-200"
              >
                Start Voice Call
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Video Counseling Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 transform transition-all duration-300 relative">
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Video Therapy</h2>
              <p className="text-gray-600">Connect with a licensed therapist via video call</p>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="bg-purple-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Available Therapists</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                        <UserCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Dr. Lisa Anderson</p>
                        <p className="text-sm text-gray-600">Available now</p>
                      </div>
                    </div>
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                        <UserCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Dr. David Kim</p>
                        <p className="text-sm text-gray-600">Available in 20 min</p>
                      </div>
                    </div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowVideoModal(false)}
                className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Starting video session with Dr. Lisa Anderson. This would initiate the video call in a real application.');
                  setShowVideoModal(false);
                }}
                className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-200"
              >
                Start Video Call
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                Zenup
              </span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-purple-600 transition-colors">Features</a>
              <a href="#support" className="text-gray-600 hover:text-purple-600 transition-colors">Support</a>
              <a href="#community" className="text-gray-600 hover:text-purple-600 transition-colors">Community</a>
              <a href="#privacy" className="text-gray-600 hover:text-purple-600 transition-colors">Privacy</a>
              <button 
                onClick={handleStartJourney}
                className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-2 rounded-full hover:from-purple-600 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Get Started
              </button>
            </nav>

            <button 
              className="md:hidden p-2"
              onClick={toggleMobileMenu}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col space-y-4">
                <a href="#features" className="text-gray-600 hover:text-purple-600 transition-colors">Features</a>
                <a href="#support" className="text-gray-600 hover:text-purple-600 transition-colors">Support</a>
                <a href="#community" className="text-gray-600 hover:text-purple-600 transition-colors">Community</a>
                <a href="#privacy" className="text-gray-600 hover:text-purple-600 transition-colors">Privacy</a>
                <button 
                  onClick={handleStartJourney}
                  className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-2 rounded-full hover:from-purple-600 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg w-fit"
                >
                  Get Started
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Your Mental Health,
                <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent block">
                  Your Journey
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                A safe, anonymous, and culturally inclusive platform designed specifically for university students. 
                Access AI-powered support, professional counseling, and peer community 24/7.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleStartJourney}
                  className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Start Your Journey
                </button>
                <button 
                  onClick={() => {
                    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="border-2 border-purple-300 text-purple-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-50 transition-all duration-200"
                >
                  Learn More
                </button>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center gap-6 mt-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>24/7 Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <span>100% Anonymous</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>HIPAA Compliant</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-purple-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Your Wellness Dashboard</h3>
                  <div className="flex gap-2">
                    <Smartphone className="w-5 h-5 text-purple-500" />
                    <Monitor className="w-5 h-5 text-purple-300" />
                  </div>
                </div>
                
                {/* Mock Dashboard */}
                <div className="space-y-4">
                  <button
                    onClick={() => setShowChatbot(true)}
                    className="w-full flex items-center justify-between p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                        <Brain className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">AI Companion</p>
                        <p className="text-sm text-gray-600">Available now</p>
                      </div>
                    </div>
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  </button>
                  
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
                        <UserCircle className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Dr. Sarah Chen</p>
                        <p className="text-sm text-gray-600">Next session: Tomorrow 2PM</p>
                      </div>
                    </div>
                    <Video className="w-5 h-5 text-purple-500" />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl text-white text-center">
                      <Award className="w-6 h-6 mx-auto mb-1" />
                      <p className="text-xs">Mindful Week</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-400 to-purple-500 p-3 rounded-xl text-white text-center">
                      <Star className="w-6 h-6 mx-auto mb-1" />
                      <p className="text-xs">7 Day Streak</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-300 to-purple-400 p-3 rounded-xl text-white text-center">
                      <TrendingUp className="w-6 h-6 mx-auto mb-1" />
                      <p className="text-xs">Mood +15%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Mental Wellness
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive support designed specifically for the unique challenges of university life
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Brain,
                title: "AI Companion",
                description: "24/7 intelligent support that understands student life and provides personalized guidance",
                color: "from-purple-500 to-purple-600"
              },
              {
                icon: Video,
                title: "Professional Counseling",
                description: "Licensed therapists available via chat, audio, or video whenever you need them",
                color: "from-purple-400 to-purple-500"
              },
              {
                icon: Heart,
                title: "Mood Tracking",
                description: "Track your emotional journey with intuitive tools and gain insights into your patterns",
                color: "from-purple-600 to-purple-700"
              },
              {
                icon: Users,
                title: "Peer Community",
                description: "Connect with fellow students in a safe, moderated environment with cultural inclusivity",
                color: "from-purple-300 to-purple-400"
              }
            ].map((feature, index) => {
              const handleFeatureClick = () => {
                if (feature.title === "AI Companion") {
                  setShowChatbot(true);
                } else if (feature.title === "Mood Tracking") {
                  handleStartJourney();
                }
              };
              
              return (
                <div 
                  key={index} 
                  onClick={handleFeatureClick}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100 group cursor-pointer"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Professional Support Section */}
      <section id="support" className="py-20 bg-gradient-to-br from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Professional Support When You Need It
            </h2>
            <p className="text-xl text-gray-600">Choose how you want to connect with licensed mental health professionals</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                icon: MessageCircle,
                title: "Chat Counseling",
                description: "Text-based sessions that fit your schedule. Perfect for students who prefer writing or need flexibility during classes.",
                features: ["Instant messaging", "File sharing", "Session transcripts", "24/7 availability"]
              },
              {
                icon: Headphones,
                title: "Voice Sessions",
                description: "Audio-only counseling for a more personal connection while maintaining privacy and comfort.",
                features: ["High-quality audio", "Background noise cancellation", "Recording available", "Phone or app access"]
              },
              {
                icon: Video,
                title: "Video Therapy",
                description: "Face-to-face sessions from anywhere on campus or at home. The closest experience to in-person therapy.",
                features: ["HD video quality", "Screen sharing", "Virtual backgrounds", "Multi-device support"]
              }
            ].map((option, index) => {
              const handleBookSession = () => {
                if (option.title === "Chat Counseling") {
                  setShowChatModal(true);
                } else if (option.title === "Voice Sessions") {
                  setShowVoiceModal(true);
                } else if (option.title === "Video Therapy") {
                  setShowVideoModal(true);
                }
              };
              
              return (
                <div key={index} className="bg-white rounded-2xl shadow-xl p-8 border border-purple-100 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4">
                      <option.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{option.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed">{option.description}</p>
                  <ul className="space-y-3 mb-8">
                    {option.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={handleBookSession}
                    className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-200"
                  >
                    Book Session
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Self-Help Tools */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Self-Help Tools for Daily Wellness
            </h2>
            <p className="text-xl text-gray-600">Build healthy habits with guided tools designed for busy student schedules</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-8">
                {[
                  {
                    icon: Moon,
                    title: "Guided Meditation",
                    description: "5-minute to 30-minute sessions tailored for students. Choose from stress relief, focus enhancement, or sleep preparation.",
                    stats: "200+ sessions available"
                  },
                  {
                    icon: BarChart3,
                    title: "Mood Analytics",
                    description: "Track emotional patterns and identify triggers. Get personalized insights and recommendations based on your data.",
                    stats: "Privacy-protected tracking"
                  },
                  {
                    icon: Sun,
                    title: "Daily Check-ins",
                    description: "Quick wellness assessments that help you stay aware of your mental state and build self-reflection habits.",
                    stats: "2-minute daily commitment"
                  }
                ].map((tool, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <tool.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{tool.title}</h3>
                      <p className="text-gray-600 mb-2 leading-relaxed">{tool.description}</p>
                      <p className="text-sm text-purple-600 font-semibold">{tool.stats}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white rounded-3xl p-8 border border-purple-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Today's Meditation</h3>
              
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-gray-900">Exam Stress Relief</h4>
                  <span className="text-sm text-purple-600 font-semibold">12 min</span>
                </div>
                <p className="text-gray-600 mb-4">A calming session designed to help you release tension before important exams and regain focus.</p>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => {
                      if (!currentMeditation) {
                        setCurrentMeditation('Exam Stress Relief');
                        setIsMeditationPlaying(true);
                        setMeditationProgress(0);
                        const duration = 12 * 60; // 12 minutes in seconds
                        let elapsed = 0;
                        if (meditationIntervalRef.current) {
                          clearInterval(meditationIntervalRef.current);
                        }
                        meditationIntervalRef.current = setInterval(() => {
                          elapsed += 1;
                          setMeditationProgress((elapsed / duration) * 100);
                          if (elapsed >= duration) {
                            if (meditationIntervalRef.current) {
                              clearInterval(meditationIntervalRef.current);
                              meditationIntervalRef.current = null;
                            }
                            setIsMeditationPlaying(false);
                            setCurrentMeditation(null);
                            setMeditationProgress(0);
                          }
                        }, 1000);
                      } else {
                        if (isMeditationPlaying) {
                          if (meditationIntervalRef.current) {
                            clearInterval(meditationIntervalRef.current);
                            meditationIntervalRef.current = null;
                          }
                        } else {
                          const duration = 12 * 60;
                          const elapsed = Math.floor((meditationProgress / 100) * duration);
                          let currentElapsed = elapsed;
                          meditationIntervalRef.current = setInterval(() => {
                            currentElapsed += 1;
                            setMeditationProgress((currentElapsed / duration) * 100);
                            if (currentElapsed >= duration) {
                              if (meditationIntervalRef.current) {
                                clearInterval(meditationIntervalRef.current);
                                meditationIntervalRef.current = null;
                              }
                              setIsMeditationPlaying(false);
                              setCurrentMeditation(null);
                              setMeditationProgress(0);
                            }
                          }, 1000);
                        }
                        setIsMeditationPlaying(!isMeditationPlaying);
                      }
                    }}
                    className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-3 rounded-full hover:from-purple-600 hover:to-purple-700 transition-all duration-200"
                  >
                    {isMeditationPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  <div className="flex-1 bg-purple-100 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full transition-all duration-300" style={{width: `${meditationProgress}%`}}></div>
                  </div>
                  <span className="text-sm text-gray-500">
                    {currentMeditation && isMeditationPlaying 
                      ? `${Math.floor((meditationProgress / 100) * 12)}:${String(Math.floor(((meditationProgress / 100) * 12 * 60) % 60)).padStart(2, '0')} / 12:00`
                      : currentMeditation ? '12:00 / 12:00' : '0:00 / 12:00'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {['Focus Boost', 'Sleep Stories', 'Anxiety Relief'].map((session, index) => (
                  <button 
                    key={index} 
                    onClick={() => {
                      if (meditationIntervalRef.current) {
                        clearInterval(meditationIntervalRef.current);
                        meditationIntervalRef.current = null;
                      }
                      setCurrentMeditation(session);
                      setIsMeditationPlaying(true);
                      setMeditationProgress(0);
                      const duration = 10 * 60; // 10 minutes
                      let elapsed = 0;
                      meditationIntervalRef.current = setInterval(() => {
                        elapsed += 1;
                        setMeditationProgress((elapsed / duration) * 100);
                        if (elapsed >= duration) {
                          if (meditationIntervalRef.current) {
                            clearInterval(meditationIntervalRef.current);
                            meditationIntervalRef.current = null;
                          }
                          setIsMeditationPlaying(false);
                          setCurrentMeditation(null);
                          setMeditationProgress(0);
                        }
                      }, 1000);
                    }}
                    className="bg-white p-4 rounded-xl text-center hover:shadow-md transition-all duration-200 border border-purple-100"
                  >
                    <div className="text-lg mb-1">🧘‍♀️</div>
                    <p className="text-xs text-gray-700 font-medium">{session}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-20 bg-gradient-to-br from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Connect with Your Peer Community
            </h2>
            <p className="text-xl text-gray-600">Safe, moderated spaces for students to share experiences and support each other</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-purple-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Discussion Groups</h3>
                  <Globe className="w-6 h-6 text-purple-500" />
                </div>
                
                <div className="space-y-4">
                  {[
                    {
                      title: "Exam Anxiety Support",
                      members: "1,247 members",
                      activity: "Active now",
                      color: "bg-purple-500"
                    },
                    {
                      title: "International Students",
                      members: "856 members", 
                      activity: "2 new posts",
                      color: "bg-purple-400"
                    },
                    {
                      title: "LGBTQ+ Safe Space",
                      members: "623 members",
                      activity: "5 new posts",
                      color: "bg-purple-600"
                    },
                    {
                      title: "First-Gen College Students",
                      members: "934 members",
                      activity: "Active now",
                      color: "bg-purple-300"
                    }
                  ].map((group, index) => (
                    <div 
                      key={index} 
                      onClick={() => {
                        alert(`Opening ${group.title} discussion group. This would navigate to the group page in a real application.`);
                      }}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-purple-50 transition-colors duration-200 cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 ${group.color} rounded-full`}></div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{group.title}</h4>
                          <p className="text-sm text-gray-600">{group.members}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-purple-600 font-medium">{group.activity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-purple-100 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Community Guidelines</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span>Respect and kindness always</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Lock className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span>No personal information sharing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Users className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span>Inclusive and culturally sensitive</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Heart className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span>Support, don't diagnose</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4">24/7 Moderation</h3>
                <p className="text-purple-100 text-sm mb-4">
                  Our trained moderators and AI systems ensure a safe environment around the clock.
                </p>
                <button 
                  onClick={() => {
                    alert('Opening report concern form. This would open a reporting interface in a real application.');
                  }}
                  className="bg-white text-purple-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-purple-50 transition-colors"
                >
                  Report Concern
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gamification Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Your Wellness Journey
            </h2>
            <p className="text-xl text-gray-600">Track progress, earn achievements, and celebrate your mental health milestones</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-3xl p-8 border border-purple-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Achievement Badges</h3>
              
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { icon: "🧘", name: "Mindful Beginner", earned: true },
                  { icon: "🌟", name: "7-Day Streak", earned: true },
                  { icon: "💙", name: "Mood Tracker", earned: true },
                  { icon: "🤝", name: "Community Helper", earned: false },
                  { icon: "📚", name: "Self-Care Scholar", earned: false },
                  { icon: "🌈", name: "Wellness Warrior", earned: false }
                ].map((badge, index) => (
                  <div key={index} className={`p-4 rounded-xl text-center ${badge.earned ? 'bg-gradient-to-br from-purple-500 to-purple-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    <div className="text-2xl mb-2">{badge.icon}</div>
                    <p className="text-xs font-medium">{badge.name}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
                <h4 className="font-bold text-gray-900 mb-4">Weekly Progress</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Meditation Minutes</span>
                    <span className="text-sm font-semibold text-purple-600">45/60</span>
                  </div>
                  <div className="bg-purple-100 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Daily Check-ins</span>
                    <span className="text-sm font-semibold text-purple-600">5/7</span>
                  </div>
                  <div className="bg-purple-100 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{width: '71%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="space-y-8">
                {[
                  {
                    icon: Award,
                    title: "Milestone Rewards",
                    description: "Celebrate your progress with meaningful achievements that recognize your commitment to mental wellness."
                  },
                  {
                    icon: TrendingUp,
                    title: "Progress Analytics",
                    description: "Visualize your journey with charts and insights that help you understand your growth patterns."
                  },
                  {
                    icon: Star,
                    title: "Streak Tracking",
                    description: "Build healthy habits with streak counters for meditation, check-ins, and self-care activities."
                  }
                ].map((feature, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Trust Section */}
      <section id="privacy" className="py-20 bg-gradient-to-br from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Your Privacy is Our Priority
            </h2>
            <p className="text-xl text-gray-600">Comprehensive security measures designed to protect your mental health data</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "HIPAA Compliant",
                description: "Full compliance with healthcare privacy regulations to protect your medical information."
              },
              {
                icon: Lock,
                title: "End-to-End Encryption",
                description: "All communications and data are encrypted with military-grade security protocols."
              },
              {
                icon: UserCircle,
                title: "Anonymous Options",
                description: "Choose to remain completely anonymous while still accessing all platform features."
              },
              {
                icon: Globe,
                title: "Cultural Sensitivity",
                description: "Inclusive platform designed to respect diverse cultural backgrounds and beliefs."
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-purple-100 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 mt-12 border border-purple-100">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Trusted by Universities Nationwide</h3>
              <p className="text-gray-600">Zenup is already supporting students at top universities across the country</p>
            </div>
            
            <div className="flex justify-center items-center gap-12 opacity-60">
              {/* Mock University Logos */}
              <div className="text-gray-400 font-bold text-lg">STANFORD</div>
              <div className="text-gray-400 font-bold text-lg">MIT</div>
              <div className="text-gray-400 font-bold text-lg">HARVARD</div>
              <div className="text-gray-400 font-bold text-lg">UCLA</div>
              <div className="text-gray-400 font-bold text-lg">NYU</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Start Your Wellness Journey?
          </h2>
          <p className="text-xl text-purple-100 mb-8 leading-relaxed">
            Join thousands of students who have already taken the first step toward better mental health. 
            Sign up today and get your first AI session free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleStartJourney}
              className="bg-white text-purple-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              Start Free Trial
              <ChevronRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => {
                alert('Opening demo scheduling form. This would open a calendar/scheduling interface in a real application.');
              }}
              className="border-2 border-purple-300 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-600 transition-all duration-200"
            >
              Schedule Demo
            </button>
          </div>
          <p className="text-sm text-purple-200 mt-6">No commitment required • Available 24/7 • Student ID verification</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold text-white">Zenup</span>
              </div>
              <p className="text-gray-400 mb-4">
                Supporting university students' mental health with compassionate, accessible, and culturally inclusive care.
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-purple-400 transition-colors">Crisis Resources</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Technical Support</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">HIPAA Notice</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Accessibility</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Crisis Support</h3>
              <div className="space-y-2 text-sm">
                <p>If you're having thoughts of suicide or self-harm:</p>
                <p className="text-purple-400 font-semibold">988 Suicide & Crisis Lifeline</p>
                <p className="text-purple-400 font-semibold">Text "HOME" to 741741</p>
                <p className="text-gray-400">Available 24/7</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 Zenup. All rights reserved. • Made with ❤️ for student mental health
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Chatbot Button */}
      {!showChatbot && (
        <button
          onClick={() => setShowChatbot(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl hover:from-purple-600 hover:to-purple-700 transition-all duration-200 flex items-center justify-center z-40"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {/* AI Chatbot */}
      <Chatbot isOpen={showChatbot} onClose={() => setShowChatbot(false)} />
    </div>
  );
}

export default App;