"use client";
import { useState } from "react";
import { Compass, Users, BookOpen, MapPin, Shield, ChevronRight, X, Plane, Camera, Map, Star } from "lucide-react";
import NavBar from "../components/NavBar";

const tourSteps = [
  {
    icon: Plane,
    title: "Welcome to Haven",
    description: "Your travel companion for every adventure. We'll show you around — it only takes a minute.",
    color: "#1B3A2D",
  },
  {
    icon: Compass,
    title: "Explore",
    description: "Discover live city feeds from travelers around the world. Get AI-powered tips, local recommendations, and real-time destination info based on your GPS.",
    color: "#2D5A3D",
  },
  {
    icon: Users,
    title: "Community",
    description: "Connect with travelers in your age group. Share experiences, get advice, and never feel alone on the road. All chats are moderated for your safety.",
    color: "#3D7A52",
  },
  {
    icon: BookOpen,
    title: "My Trips",
    description: "Build your travel scrapbook. Post photo dumps, create stories, and relive every journey. Your personal travel passport lives here.",
    color: "#4A8F62",
  },
  {
    icon: Shield,
    title: "Your safety, always",
    description: "Haven uses AI age verification, real-time moderation, and age-matched communities to keep every journey safe.",
    color: "#1B3A2D",
  },
];

const quickActions = [
  { icon: Compass, label: "Discover", sub: "Explore destinations", href: "/explore" },
  { icon: Users, label: "Connect", sub: "Find travelers", href: "/community" },
  { icon: Camera, label: "Post", sub: "Share a moment", href: "/trips" },
  { icon: Map, label: "Plan", sub: "Build an itinerary", href: "/trips" },
];

export default function HomePage() {
  const [tourStep, setTourStep] = useState(0);
  const [tourDone, setTourDone] = useState(false);

  const TourIcon = tourSteps[tourStep].icon;
  const isLast = tourStep === tourSteps.length - 1;

  return (
    <main className="min-h-screen bg-[#F5F0E8] pb-24">

      {/* Tour Overlay */}
      {!tourDone && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm mb-4">
            <div className="flex justify-between items-start mb-6">
              <div className="flex gap-1.5">
                {tourSteps.map((_, i) => (
                  <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === tourStep ? "w-6 bg-[#1B3A2D]" : i < tourStep ? "w-3 bg-[#2D5A3D]" : "w-3 bg-[#D8CFC4]"}`} />
                ))}
              </div>
              <button onClick={() => setTourDone(true)} className="text-[#B0A090] hover:text-[#6B5740]">
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: `${tourSteps[tourStep].color}15` }}>
                <TourIcon size={28} style={{ color: tourSteps[tourStep].color }} />
              </div>
              <h2 className="text-[#1B3A2D] font-semibold text-lg mb-2">{tourSteps[tourStep].title}</h2>
              <p className="text-[#6B5740] text-sm leading-relaxed">{tourSteps[tourStep].description}</p>
            </div>

            <button
              onClick={() => isLast ? setTourDone(true) : setTourStep(s => s + 1)}
              className="w-full bg-[#1B3A2D] text-[#F5F0E8] font-semibold py-3 rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-[#2D5A3D] transition-colors"
            >
              {isLast ? "Let's go" : "Next"} <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-[#1B3A2D] pt-12 pb-8 px-5">
        <div className="max-w-lg mx-auto">
          <p className="text-[#6B9E7A] text-xs tracking-widest mb-1">WELCOME BACK</p>
          <h1 className="text-[#F5F0E8] text-2xl font-bold mb-1">Haven</h1>
          <div className="flex items-center gap-1.5 mt-3">
            <MapPin size={13} className="text-[#6B9E7A]" />
            <span className="text-[#6B9E7A] text-xs">Detecting your location...</span>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-5">

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 -mt-5 mb-6">
          {[
            { label: "Trips", value: "0" },
            { label: "Countries", value: "0" },
            { label: "Connections", value: "0" },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white border border-[#D8CFC4] rounded-2xl p-4 text-center shadow-sm">
              <p className="text-2xl font-bold text-[#1B3A2D]">{value}</p>
              <p className="text-[#B0A090] text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h2 className="text-[#1B3A2D] font-semibold text-sm mb-3 tracking-wide">QUICK ACTIONS</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map(({ icon: Icon, label, sub, href }) => (
              <a key={label} href={href} className="bg-white border border-[#D8CFC4] rounded-2xl p-4 flex items-center gap-3 hover:border-[#1B3A2D] transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-[#F5F0E8] flex items-center justify-center group-hover:bg-[#1B3A2D] transition-colors">
                  <Icon size={18} className="text-[#1B3A2D] group-hover:text-[#F5F0E8] transition-colors" />
                </div>
                <div>
                  <p className="text-[#1B3A2D] text-sm font-medium">{label}</p>
                  <p className="text-[#B0A090] text-xs">{sub}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Start your journey */}
        <div className="mb-6">
          <h2 className="text-[#1B3A2D] font-semibold text-sm mb-3 tracking-wide">YOUR JOURNEY</h2>
          <div className="bg-[#1B3A2D] rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <Plane size={18} className="text-[#F5F0E8]" />
              </div>
              <div>
                <p className="text-[#F5F0E8] font-medium text-sm">No trips yet</p>
                <p className="text-[#6B9E7A] text-xs">Start planning your first adventure</p>
              </div>
            </div>
            <a href="/trips" className="w-full bg-white/10 hover:bg-white/20 transition-colors text-[#F5F0E8] text-sm font-medium py-2.5 rounded-xl text-center">
              Create my first trip
            </a>
          </div>
        </div>

        {/* Explore prompt */}
        <div className="mb-6">
          <h2 className="text-[#1B3A2D] font-semibold text-sm mb-3 tracking-wide">DISCOVER THE WORLD</h2>
          <a href="/explore" className="block bg-white border border-[#D8CFC4] rounded-2xl p-5 hover:border-[#1B3A2D] transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F5F0E8] flex items-center justify-center">
                  <Compass size={18} className="text-[#1B3A2D]" />
                </div>
                <div>
                  <p className="text-[#1B3A2D] font-medium text-sm">Live traveler feed</p>
                  <p className="text-[#B0A090] text-xs">See what's happening worldwide</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-[#B0A090]" />
            </div>
          </a>
        </div>

        {/* Safety badge */}
        <div className="bg-white border border-[#D8CFC4] rounded-2xl p-4 flex items-center gap-3">
          <Shield size={18} className="text-[#2D5A3D] shrink-0" />
          <div>
            <p className="text-[#1B3A2D] text-sm font-medium">Safe & verified</p>
            <p className="text-[#B0A090] text-xs leading-relaxed">Your account is age-verified and protected by Haven's AI safety system.</p>
          </div>
          <Star size={14} className="text-[#D8CFC4] shrink-0" />
        </div>

      </div>
      <NavBar />
    </main>
  );
}
