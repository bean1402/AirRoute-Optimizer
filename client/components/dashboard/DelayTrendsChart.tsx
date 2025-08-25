import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FlightData } from "@shared/flight-data";

interface DelayTrendsChartProps {
  flights: FlightData[];
}

export function DelayTrendsChart({ flights }: DelayTrendsChartProps) {
  // Group flights by date and calculate average delay
  const trendData = flights.reduce((acc, flight) => {
    const date = flight.scheduledDeparture.toISOString().split('T')[0];
    if (!acc[date]) {
      acc[date] = { date, delays: [], totalFlights: 0 };
    }
    acc[date].delays.push(flight.delay);
    acc[date].totalFlights++;
    return acc;
  }, {} as Record<string, { date: string; delays: number[]; totalFlights: number }>);

  const chartData = Object.values(trendData)
    .map(item => ({
      date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      avgDelay: item.delays.reduce((sum, delay) => sum + delay, 0) / item.delays.length,
      totalFlights: item.totalFlights,
      onTimeRate: (item.delays.filter(d => d === 0).length / item.delays.length) * 100
    }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-14); // Last 14 days

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-red-50/20 hover:shadow-xl transition-all duration-300">
      <CardHeader className="bg-gradient-to-r from-red-50/50 to-transparent">
        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-r from-red-400 to-orange-400 rounded-full"></div>
          Delay Trends (Last 14 Days)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="date" 
                className="text-xs"
                tick={{ fontSize: 12 }}
              />
              <YAxis
                yAxisId="left"
                className="text-xs"
                tick={{ fontSize: 12 }}
                label={{ value: 'Average Delay (min)', angle: -90, position: 'insideLeft' }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                className="text-xs"
                tick={{ fontSize: 12 }}
                label={{ value: 'On-Time Rate (%)', angle: 90, position: 'insideRight' }}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  `${value.toFixed(1)}${name === 'avgDelay' ? ' min' : '%'}`, 
                  name === 'avgDelay' ? 'Avg Delay' : 'On-Time Rate'
                ]}
                labelFormatter={(label) => `Date: ${label}`}
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
              />
              <Line
                type="monotone"
                dataKey="avgDelay"
                stroke="hsl(var(--destructive))"
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--destructive))', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
                yAxisId="left"
              />
              <Line 
                type="monotone" 
                dataKey="onTimeRate" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
                yAxisId="right"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
