import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, X } from "lucide-react"

const activeFilters = [{ label: "Status: On Duty", value: "status:on-duty" }]

export function TeamFilters() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search teams by name, station, or member..." className="pl-10" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Select>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="on-scene">On Scene</SelectItem>
                <SelectItem value="en-route">En Route</SelectItem>
                <SelectItem value="off-duty">Off Duty</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Station" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stations</SelectItem>
                <SelectItem value="station-1">Station 1</SelectItem>
                <SelectItem value="station-2">Station 2</SelectItem>
                <SelectItem value="station-3">Station 3</SelectItem>
                <SelectItem value="station-4">Station 4</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Team Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="engine">Engine Company</SelectItem>
                <SelectItem value="ladder">Ladder Company</SelectItem>
                <SelectItem value="rescue">Rescue Squad</SelectItem>
                <SelectItem value="hazmat">Hazmat Team</SelectItem>
                <SelectItem value="ems">EMS Unit</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-1" />
              More Filters
            </Button>
          </div>
        </div>

        {activeFilters.length > 0 && (
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {activeFilters.map((filter) => (
              <Badge key={filter.value} variant="secondary" className="gap-1">
                {filter.label}
                <X className="h-3 w-3 cursor-pointer" />
              </Badge>
            ))}
            <Button variant="ghost" size="sm" className="text-xs">
              Clear all
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
