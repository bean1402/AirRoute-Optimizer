import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FlightData } from "@shared/flight-data";
import { Plane, Clock, TrendingUp, AlertTriangle } from "lucide-react";

interface KPICardsProps {
  flights: FlightData[];
}

export function KPICards({ flights }: KPICardsProps) {
  const totalFlights = flights.length;
  const avgDelay = flights.reduce((sum, flight) => sum + flight.delay, 0) / totalFlights;
  const onTimeFlights = flights.filter(flight => flight.delay === 0).length;
  const onTimePercentage = (onTimeFlights / totalFlights) * 100;
  const delayedFlights = flights.filter(flight => flight.delay > 0).length;

  const kpis = [
    {
      title: "Total Flights",
      value: totalFlights.toLocaleString(),
      icon: Plane,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Average Delay",
      value: `${avgDelay.toFixed(1)} min`,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    },
    {
      title: "On-Time Rate",
      value: `${onTimePercentage.toFixed(1)}%`,
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      title: "Delayed Flights",
      value: delayedFlights.toLocaleString(),
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-red-50"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpis.map((kpi, index) => {
        const Icon = kpi.icon;
        return (
          <Card key={index} className="group relative border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-gray-50/50 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-slate-600 group-hover:text-slate-800 transition-colors">
                {kpi.title}
              </CardTitle>
              <div className={`${kpi.bgColor} p-3 rounded-xl shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                <Icon className={`h-5 w-5 ${kpi.color}`} />
              </div>
            </CardHeader>
            <CardContent className="relative">
              <div className="text-3xl font-bold text-slate-900 group-hover:text-slate-800 transition-colors">{kpi.value}</div>
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-current to-transparent opacity-10 mt-3 rounded-full"></div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
