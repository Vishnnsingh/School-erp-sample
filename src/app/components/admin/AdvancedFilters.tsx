import { useState } from "react";
import { Filter, X, Save, RotateCcw } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { toast } from "sonner";

interface FilterField {
  name: string;
  label: string;
  type: "text" | "select" | "date" | "number" | "daterange";
  options?: { value: string; label: string }[];
  placeholder?: string;
}

interface AdvancedFiltersProps {
  fields: FilterField[];
  onApplyFilters: (filters: Record<string, any>) => void;
  savedFilters?: { name: string; filters: Record<string, any> }[];
}

export function AdvancedFilters({ fields, onApplyFilters, savedFilters = [] }: AdvancedFiltersProps) {
  const [open, setOpen] = useState(false);
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);
  const [saveFilterDialogOpen, setSaveFilterDialogOpen] = useState(false);
  const [filterName, setFilterName] = useState("");

  const handleFilterChange = (field: string, value: any) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
  };

  const applyFilters = () => {
    const activeFilters = Object.entries(filters).filter(([_, value]) => value !== "" && value !== null && value !== undefined);
    setActiveFiltersCount(activeFilters.length);
    onApplyFilters(filters);
    setOpen(false);
    toast.success(`${activeFilters.length} filter(s) applied`);
  };

  const resetFilters = () => {
    setFilters({});
    setActiveFiltersCount(0);
    onApplyFilters({});
    toast.info("All filters cleared");
  };

  const saveFilter = () => {
    if (!filterName.trim()) {
      toast.error("Please enter a filter name");
      return;
    }
    toast.success(`Filter "${filterName}" saved successfully`);
    setSaveFilterDialogOpen(false);
    setFilterName("");
  };

  const loadSavedFilter = (savedFilter: { name: string; filters: Record<string, any> }) => {
    setFilters(savedFilter.filters);
    const activeFilters = Object.entries(savedFilter.filters).filter(([_, value]) => value !== "" && value !== null);
    setActiveFiltersCount(activeFilters.length);
    onApplyFilters(savedFilter.filters);
    setOpen(false);
    toast.success(`Loaded filter: ${savedFilter.name}`);
  };

  const renderFilterField = (field: FilterField) => {
    switch (field.type) {
      case "select":
        return (
          <Select value={filters[field.name] || ""} onValueChange={(value) => handleFilterChange(field.name, value)}>
            <SelectTrigger>
              <SelectValue placeholder={field.placeholder || `Select ${field.label}`} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All</SelectItem>
              {field.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case "date":
        return (
          <Input
            type="date"
            value={filters[field.name] || ""}
            onChange={(e) => handleFilterChange(field.name, e.target.value)}
          />
        );

      case "number":
        return (
          <Input
            type="number"
            placeholder={field.placeholder || `Enter ${field.label}`}
            value={filters[field.name] || ""}
            onChange={(e) => handleFilterChange(field.name, e.target.value)}
          />
        );

      case "daterange":
        return (
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="date"
              placeholder="From"
              value={filters[`${field.name}_from`] || ""}
              onChange={(e) => handleFilterChange(`${field.name}_from`, e.target.value)}
            />
            <Input
              type="date"
              placeholder="To"
              value={filters[`${field.name}_to`] || ""}
              onChange={(e) => handleFilterChange(`${field.name}_to`, e.target.value)}
            />
          </div>
        );

      case "text":
      default:
        return (
          <Input
            type="text"
            placeholder={field.placeholder || `Enter ${field.label}`}
            value={filters[field.name] || ""}
            onChange={(e) => handleFilterChange(field.name, e.target.value)}
          />
        );
    }
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <Button onClick={() => setOpen(true)} variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filters
          {activeFiltersCount > 0 && (
            <Badge variant="secondary" className="ml-2 px-1.5 py-0.5 text-xs">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>

        {activeFiltersCount > 0 && (
          <Button onClick={resetFilters} variant="ghost" size="sm">
            <X className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto" aria-describedby="filters-description">
          <DialogHeader>
            <DialogTitle>Advanced Filters</DialogTitle>
            <DialogDescription id="filters-description">
              Apply multiple filters to refine your results
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Saved Filters */}
            {savedFilters.length > 0 && (
              <>
                <div>
                  <Label className="text-sm font-semibold mb-3 block">Saved Filters</Label>
                  <div className="flex flex-wrap gap-2">
                    {savedFilters.map((savedFilter, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => loadSavedFilter(savedFilter)}
                      >
                        {savedFilter.name}
                      </Button>
                    ))}
                  </div>
                </div>
                <Separator />
              </>
            )}

            {/* Filter Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field) => (
                <div key={field.name}>
                  <Label htmlFor={field.name} className="mb-2 block">
                    {field.label}
                  </Label>
                  {renderFilterField(field)}
                </div>
              ))}
            </div>

            {/* Active Filters Summary */}
            {activeFiltersCount > 0 && (
              <div className="bg-muted p-4 rounded-lg">
                <div className="text-sm font-semibold mb-2">Active Filters:</div>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(filters)
                    .filter(([_, value]) => value !== "" && value !== null && value !== undefined)
                    .map(([key, value]) => {
                      const field = fields.find(f => f.name === key || key.startsWith(f.name));
                      if (!field) return null;
                      return (
                        <Badge key={key} variant="secondary" className="gap-1">
                          {field.label}: {value}
                          <button
                            onClick={() => handleFilterChange(key, "")}
                            className="ml-1 hover:text-destructive"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      );
                    })}
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <div className="flex-1 flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSaveFilterDialogOpen(true)}
                disabled={activeFiltersCount === 0}
              >
                <Save className="h-4 w-4 mr-2" />
                Save Filter
              </Button>
              <Button variant="outline" size="sm" onClick={resetFilters}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={applyFilters}>
                Apply Filters
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Save Filter Dialog */}
      <Dialog open={saveFilterDialogOpen} onOpenChange={setSaveFilterDialogOpen}>
        <DialogContent aria-describedby="save-filter-description">
          <DialogHeader>
            <DialogTitle>Save Filter</DialogTitle>
            <DialogDescription id="save-filter-description">
              Give this filter combination a name for quick access later
            </DialogDescription>
          </DialogHeader>

          <div>
            <Label htmlFor="filterName" className="mb-2 block">
              Filter Name
            </Label>
            <Input
              id="filterName"
              placeholder="e.g., Active Students 2024"
              value={filterName}
              onChange={(e) => setFilterName(e.target.value)}
            />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setSaveFilterDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveFilter}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
