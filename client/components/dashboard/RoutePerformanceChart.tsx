import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { RouteStats } from "@shared/flight-data";

interface RoutePerformanceChartProps {
  routeStats: RouteStats[];
}

export function RoutePerformanceChart({ routeStats }: RoutePerformanceChartProps) {
  const chartData = routeStats.map(route => ({
    ...route,
    size: Math.max(20, Math.min(200, route.totalFlights / 2)) // Scale bubble size
  }));

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-emerald-50/20 hover:shadow-xl transition-all duration-300">
      <CardHeader className="bg-gradient-to-r from-emerald-50/50 to-transparent">
        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
          Route Performance
        </CardTitle>
        <p className="text-sm text-slate-600 mt-2 bg-white/50 rounded-lg p-2 border border-emerald-100">
          Bubble size represents total flights. X-axis shows average delay, Y-axis shows on-time percentage.
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                type="number" 
                dataKey="averageDelay" 
                name="Average Delay"
                unit=" min"
                className="text-xs"
                tick={{ fontSize: 12 }}
                label={{ value: 'Average Delay (minutes)', position: 'insideBottom', offset: -10 }}
              />
              <YAxis 
                type="number" 
                dataKey="onTimePercentage" 
                name="On-Time Rate"
                unit="%"
                domain={[0, 100]}
                className="text-xs"
                tick={{ fontSize: 12 }}
                label={{ value: 'On-Time Rate (%)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                formatter={(value: number, name: string) => [
                  `${value.toFixed(1)}${name === 'averageDelay' ? ' min' : '%'}`,
                  name === 'averageDelay' ? 'Avg Delay' : 'On-Time Rate'
                ]}
                labelFormatter={(label, payload) => 
                  payload && payload[0] ? `Route: ${payload[0].payload.route}` : ''
                }
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
              />
              <Scatter 
                name="Routes" 
                data={chartData} 
                fill="hsl(var(--primary))"
                fillOpacity={0.6}
                stroke="hsl(var(--primary))"
                strokeWidth={2}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          {routeStats.slice(0, 4).map((route, index) => (
            <div key={index} className="text-center p-3 bg-gradient-to-br from-white to-emerald-50 rounded-xl border border-emerald-100 hover:shadow-md transition-all duration-200 hover:scale-105">
              <div className="font-semibold text-slate-800">{route.route}</div>
              <div className="text-xs text-emerald-600 mt-1 font-medium">
                {route.totalFlights} flights
              </div>
              <div className="h-1 w-full bg-gradient-to-r from-emerald-200 to-teal-200 rounded-full mt-2"></div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
