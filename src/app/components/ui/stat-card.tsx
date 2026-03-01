import { cn } from "./utils";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: LucideIcon;
  description?: string;
  trend?: {
    value: number;
    label?: string;
  };
  className?: string;
  variant?: "default" | "gradient";
}

export function StatCard({
  title,
  value,
  icon: Icon,
  description,
  trend,
  className,
  variant = "default",
}: StatCardProps) {
  const isPositiveTrend = trend && trend.value > 0;
  const isNegativeTrend = trend && trend.value < 0;

  return (
    <Card
      className={cn(
        variant === "gradient" &&
          "bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20",
        className
      )}
    >
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-baseline gap-2 mt-2">
              <h3 className="text-3xl font-bold">{value}</h3>
              {trend && (
                <span
                  className={cn(
                    "text-sm font-medium flex items-center gap-1",
                    isPositiveTrend && "text-green-600 dark:text-green-400",
                    isNegativeTrend && "text-red-600 dark:text-red-400"
                  )}
                >
                  {isPositiveTrend && <TrendingUp className="h-4 w-4" />}
                  {isNegativeTrend && <TrendingDown className="h-4 w-4" />}
                  {Math.abs(trend.value)}%
                </span>
              )}
            </div>
            {description && (
              <p className="text-xs text-muted-foreground mt-1">{description}</p>
            )}
            {trend?.label && (
              <p className="text-xs text-muted-foreground mt-1">{trend.label}</p>
            )}
          </div>
          {Icon && (
            <div className="ml-4">
              <div className="rounded-lg bg-primary/10 p-3">
                <Icon className="size-6 text-primary" />
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
