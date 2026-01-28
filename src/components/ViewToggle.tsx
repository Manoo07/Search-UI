import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Search, Columns } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface ViewToggleProps {
  value: 'search' | 'comparison';
  onChange: (value: 'search' | 'comparison') => void;
}

export function ViewToggle({ value, onChange }: ViewToggleProps) {
  return (
    <ToggleGroup 
      type="single" 
      value={value} 
      onValueChange={(v) => v && onChange(v as 'search' | 'comparison')}
      className="bg-secondary/50 p-1 rounded-lg border border-border/50"
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <ToggleGroupItem 
            value="search" 
            aria-label="Search View"
            className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground px-3 py-1.5 rounded-md transition-all"
          >
            <Search className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">Search</span>
          </ToggleGroupItem>
        </TooltipTrigger>
        <TooltipContent>Netflix-style search</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <ToggleGroupItem 
            value="comparison" 
            aria-label="Comparison View"
            className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground px-3 py-1.5 rounded-md transition-all"
          >
            <Columns className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">Compare</span>
          </ToggleGroupItem>
        </TooltipTrigger>
        <TooltipContent>Side-by-side strategy comparison</TooltipContent>
      </Tooltip>
    </ToggleGroup>
  );
}
