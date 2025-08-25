import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TimeSlotStats } from "@shared/flight-data";

interface BusiestTimeSlotsChartProps {
  timeSlotStats: TimeSlotStats[];
}

export function BusiestTimeSlotsChart({ timeSlotStats }: BusiestTimeSlotsChartProps) {
  // Create color gradient based on flight count
  const maxFlights = Math.max(...timeSlotStats.map(slot => slot.totalFlights));
  const getBarColor = (flights: number) => {
    const intensity = flights / maxFlights;
    if (intensity > 0.8) return 'hsl(var(--destructive))';
    if (intensity > 0.6) return 'hsl(var(--orange))';
    if (intensity > 0.4) return 'hsl(var(--yellow))';
    return 'hsl(var(--primary))';
  };

  const chartData = timeSlotStats.map(slot => ({
    ...slot,
    barColor: getBarColor(slot.totalFlights)
  }));

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-blue-50/20 hover:shadow-xl transition-all duration-300">
      <CardHeader className="bg-gradient-to-r from-blue-50/50 to-transparent">
        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full"></div>
          Busiest Time Slots
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="timeSlot" 
                className="text-xs"
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                className="text-xs"
                tick={{ fontSize: 12 }}
                label={{ value: 'Number of Flights', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  value,
                  name === 'totalFlights' ? 'Total Flights' : 
                  name === 'averageDelay' ? 'Avg Delay (min)' : name
                ]}
                labelFormatter={(label) => `Time Slot: ${label}`}
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
              />
              <Bar dataKey="totalFlights" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.barColor} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
          <div className="text-xs font-medium text-slate-600 mb-3">Traffic Intensity Legend:</div>
          <div className="flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-lg shadow-sm" style={{ backgroundColor: 'hsl(var(--primary))' }}></div>
              <span className="font-medium text-slate-700">Low</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-lg bg-yellow-400 shadow-sm"></div>
              <span className="font-medium text-slate-700">Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-lg bg-orange-400 shadow-sm"></div>
              <span className="font-medium text-slate-700">High</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-lg shadow-sm" style={{ backgroundColor: 'hsl(var(--destructive))' }}></div>
              <span className="font-medium text-slate-700">Very High</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
