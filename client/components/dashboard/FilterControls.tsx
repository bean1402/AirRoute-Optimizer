import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface FilterControlsProps {
  routes: string[];
  timeSlots: string[];
  selectedRoute: string;
  selectedTimeSlot: string;
  onRouteChange: (route: string) => void;
  onTimeSlotChange: (timeSlot: string) => void;
  onClearFilters: () => void;
}

export function FilterControls({
  routes,
  timeSlots,
  selectedRoute,
  selectedTimeSlot,
  onRouteChange,
  onTimeSlotChange,
  onClearFilters
}: FilterControlsProps) {
  const hasActiveFilters = selectedRoute !== "all" || selectedTimeSlot !== "all";

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-slate-50/30 backdrop-blur-sm">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-transparent">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <div className="w-2 h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
            Filters
          </CardTitle>
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={onClearFilters}
              className="h-8 border-slate-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-all duration-200"
            >
              <X className="h-3 w-3 mr-1" />
              Clear All
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Route</label>
            <Select value={selectedRoute} onValueChange={onRouteChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select route" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Routes</SelectItem>
                {routes.map(route => (
                  <SelectItem key={route} value={route}>{route}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Time Slot</label>
            <Select value={selectedTimeSlot} onValueChange={onTimeSlotChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select time slot" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time Slots</SelectItem>
                {timeSlots.map(slot => (
                  <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
            <div className="text-xs font-medium text-slate-500 mb-1 w-full">Active Filters:</div>
            {selectedRoute !== "all" && (
              <Badge variant="secondary" className="flex items-center gap-2 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border-indigo-200 hover:from-indigo-200 hover:to-purple-200 transition-all duration-200 px-3 py-1">
                Route: {selectedRoute}
                <X
                  className="h-3 w-3 cursor-pointer hover:text-red-500 transition-colors"
                  onClick={() => onRouteChange("all")}
                />
              </Badge>
            )}
            {selectedTimeSlot !== "all" && (
              <Badge variant="secondary" className="flex items-center gap-2 bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 border-cyan-200 hover:from-cyan-200 hover:to-blue-200 transition-all duration-200 px-3 py-1">
                Time: {selectedTimeSlot}
                <X
                  className="h-3 w-3 cursor-pointer hover:text-red-500 transition-colors"
                  onClick={() => onTimeSlotChange("all")}
                />
              </Badge>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
