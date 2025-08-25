import { useState, useMemo } from "react";
import { FlightData, generateMockFlightData, calculateRouteStats, calculateTimeSlotStats } from "@shared/flight-data";
import { KPICards } from "@/components/dashboard/KPICards";
import { FilterControls } from "@/components/dashboard/FilterControls";
import { DelayTrendsChart } from "@/components/dashboard/DelayTrendsChart";
import { BusiestTimeSlotsChart } from "@/components/dashboard/BusiestTimeSlotsChart";
import { RoutePerformanceChart } from "@/components/dashboard/RoutePerformanceChart";
import { Plane } from "lucide-react";

export default function Index() {
  // Generate mock data - in a real app, this would come from an API
  const allFlights = useMemo(() => generateMockFlightData(), []);
  
  // Filter states
  const [selectedRoute, setSelectedRoute] = useState("all");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("all");

  // Get unique routes and time slots for filter options
  const routes = useMemo(() => 
    Array.from(new Set(allFlights.map(flight => flight.route))).sort(),
    [allFlights]
  );
  
  const timeSlots = useMemo(() => 
    Array.from(new Set(allFlights.map(flight => flight.timeSlot))).sort(),
    [allFlights]
  );

  // Filter flights based on selected filters
  const filteredFlights = useMemo(() => {
    return allFlights.filter(flight => {
      const routeMatch = selectedRoute === "all" || flight.route === selectedRoute;
      const timeSlotMatch = selectedTimeSlot === "all" || flight.timeSlot === selectedTimeSlot;
      return routeMatch && timeSlotMatch;
    });
  }, [allFlights, selectedRoute, selectedTimeSlot]);

  // Calculate statistics for charts
  const routeStats = useMemo(() => calculateRouteStats(filteredFlights), [filteredFlights]);
  const timeSlotStats = useMemo(() => calculateTimeSlotStats(filteredFlights), [filteredFlights]);

  const handleClearFilters = () => {
    setSelectedRoute("all");
    setSelectedTimeSlot("all");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      {/* Header */}
      <header className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 border-b border-indigo-200 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl shadow-lg ring-1 ring-white/20">
              <Plane className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white drop-shadow-sm">Flight Scheduling Dashboard</h1>
              <p className="text-indigo-100 mt-1">Interactive data visualization and analytics</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12 animate-in fade-in duration-700">
          {/* KPI Cards */}
          <KPICards flights={filteredFlights} />

          {/* Filters */}
          <FilterControls
            routes={routes}
            timeSlots={timeSlots}
            selectedRoute={selectedRoute}
            selectedTimeSlot={selectedTimeSlot}
            onRouteChange={setSelectedRoute}
            onTimeSlotChange={setSelectedTimeSlot}
            onClearFilters={handleClearFilters}
          />

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <DelayTrendsChart flights={filteredFlights} />
            <BusiestTimeSlotsChart timeSlotStats={timeSlotStats} />
          </div>

          {/* Route Performance Chart */}
          <RoutePerformanceChart routeStats={routeStats} />

          {/* Data Summary */}
          <div className="bg-gradient-to-br from-white via-slate-50/50 to-indigo-50/30 rounded-2xl border border-slate-200 p-8 shadow-xl backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-4 h-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
              <h3 className="text-xl font-bold text-slate-800">Data Summary</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-900 mb-3 text-base flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  Dataset Overview
                </h4>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-300 rounded-full"></span>
                    Total flights: <span className="font-semibold text-blue-700">{allFlights.length.toLocaleString()}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-300 rounded-full"></span>
                    Routes covered: <span className="font-semibold text-blue-700">{routes.length}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-300 rounded-full"></span>
                    Time slots: <span className="font-semibold text-blue-700">{timeSlots.length}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-300 rounded-full"></span>
                    Data period: <span className="font-semibold text-blue-700">Last 30 days</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-900 mb-3 text-base flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  Current Filters
                </h4>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-300 rounded-full"></span>
                    Route: <span className="font-semibold text-green-700">{selectedRoute === "all" ? "All routes" : selectedRoute}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-300 rounded-full"></span>
                    Time slot: <span className="font-semibold text-green-700">{selectedTimeSlot === "all" ? "All time slots" : selectedTimeSlot}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-300 rounded-full"></span>
                    Filtered results: <span className="font-semibold text-green-700">{filteredFlights.length.toLocaleString()}</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-900 mb-3 text-base flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  Key Insights
                </h4>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-300 rounded-full"></span>
                    Most delays occur in evening slots
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-300 rounded-full"></span>
                    Popular routes show higher delay variance
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-300 rounded-full"></span>
                    Weather patterns affect on-time performance
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-purple-300 rounded-full"></span>
                    Weekend vs weekday performance differs
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
