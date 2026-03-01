import * as React from "react";
import { cn } from "./utils";
import { CheckCircle, Circle } from "lucide-react";

export interface TimelineItem {
  title: string;
  description?: string;
  timestamp?: string;
  status?: "completed" | "current" | "upcoming";
  icon?: React.ReactNode;
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

export function Timeline({ items, className }: TimelineProps) {
  return (
    <div className={cn("space-y-8", className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const status = item.status || "upcoming";

        return (
          <div key={index} className="relative flex gap-4">
            {/* Timeline line */}
            {!isLast && (
              <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-border" />
            )}

            {/* Icon */}
            <div className="relative flex-shrink-0">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2",
                  status === "completed" &&
                    "border-primary bg-primary text-primary-foreground",
                  status === "current" &&
                    "border-primary bg-background text-primary animate-pulse",
                  status === "upcoming" && "border-muted bg-background text-muted-foreground"
                )}
              >
                {item.icon ? (
                  item.icon
                ) : status === "completed" ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <Circle className="h-4 w-4" />
                )}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 space-y-1 pt-0.5">
              <div className="flex items-center justify-between gap-2">
                <h4
                  className={cn(
                    "font-medium",
                    status === "upcoming" && "text-muted-foreground"
                  )}
                >
                  {item.title}
                </h4>
                {item.timestamp && (
                  <span className="text-xs text-muted-foreground">{item.timestamp}</span>
                )}
              </div>
              {item.description && (
                <p className="text-sm text-muted-foreground">{item.description}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
