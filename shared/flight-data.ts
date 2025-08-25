export interface FlightData {
  id: string;
  flightNumber: string;
  route: string;
  departure: string;
  arrival: string;
  timeSlot: string;
  scheduledDeparture: Date;
  actualDeparture: Date;
  delay: number; // in minutes
  aircraft: string;
  status: 'On Time' | 'Delayed' | 'Cancelled';
}

export interface RouteStats {
  route: string;
  totalFlights: number;
  averageDelay: number;
  onTimePercentage: number;
}

export interface TimeSlotStats {
  timeSlot: string;
  totalFlights: number;
  averageDelay: number;
  hour: number;
}

// Mock flight data generator
export const generateMockFlightData = (): FlightData[] => {
  const routes = [
    'NYC-LAX', 'NYC-CHI', 'NYC-MIA', 'LAX-SEA', 'CHI-DEN', 
    'MIA-ATL', 'DEN-PHX', 'SEA-SFO', 'ATL-DFW', 'PHX-LAS'
  ];
  
  const aircraft = ['Boeing 737', 'Airbus A320', 'Boeing 777', 'Airbus A350'];
  const timeSlots = [
    '06:00-08:00', '08:00-10:00', '10:00-12:00', '12:00-14:00',
    '14:00-16:00', '16:00-18:00', '18:00-20:00', '20:00-22:00'
  ];

  const flights: FlightData[] = [];
  
  for (let i = 0; i < 500; i++) {
    const route = routes[Math.floor(Math.random() * routes.length)];
    const timeSlot = timeSlots[Math.floor(Math.random() * timeSlots.length)];
    const scheduledTime = new Date(2024, 0, 1 + Math.floor(Math.random() * 30));
    
    // Add time based on slot
    const hour = parseInt(timeSlot.split(':')[0]);
    scheduledTime.setHours(hour, Math.floor(Math.random() * 60));
    
    const delay = Math.random() < 0.7 ? 0 : Math.floor(Math.random() * 180); // 70% on time
    const actualTime = new Date(scheduledTime.getTime() + delay * 60000);
    
    const status: FlightData['status'] = 
      delay === 0 ? 'On Time' : 
      delay > 120 ? 'Cancelled' : 'Delayed';

    flights.push({
      id: `FL${1000 + i}`,
      flightNumber: `AA${1000 + i}`,
      route,
      departure: route.split('-')[0],
      arrival: route.split('-')[1],
      timeSlot,
      scheduledDeparture: scheduledTime,
      actualDeparture: actualTime,
      delay,
      aircraft: aircraft[Math.floor(Math.random() * aircraft.length)],
      status
    });
  }
  
  return flights;
};

export const calculateRouteStats = (flights: FlightData[]): RouteStats[] => {
  const routeMap = new Map<string, FlightData[]>();
  
  flights.forEach(flight => {
    if (!routeMap.has(flight.route)) {
      routeMap.set(flight.route, []);
    }
    routeMap.get(flight.route)!.push(flight);
  });
  
  return Array.from(routeMap.entries()).map(([route, routeFlights]) => ({
    route,
    totalFlights: routeFlights.length,
    averageDelay: routeFlights.reduce((sum, f) => sum + f.delay, 0) / routeFlights.length,
    onTimePercentage: (routeFlights.filter(f => f.delay === 0).length / routeFlights.length) * 100
  }));
};

export const calculateTimeSlotStats = (flights: FlightData[]): TimeSlotStats[] => {
  const slotMap = new Map<string, FlightData[]>();
  
  flights.forEach(flight => {
    if (!slotMap.has(flight.timeSlot)) {
      slotMap.set(flight.timeSlot, []);
    }
    slotMap.get(flight.timeSlot)!.push(flight);
  });
  
  return Array.from(slotMap.entries()).map(([timeSlot, slotFlights]) => ({
    timeSlot,
    totalFlights: slotFlights.length,
    averageDelay: slotFlights.reduce((sum, f) => sum + f.delay, 0) / slotFlights.length,
    hour: parseInt(timeSlot.split(':')[0])
  })).sort((a, b) => a.hour - b.hour);
};
