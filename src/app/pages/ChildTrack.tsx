import { Badge } from "../components/ui/badge";

export default function ChildTrack() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <Badge className="mb-4 bg-accent">Child Track AI</Badge>
        <h1 className="text-4xl font-bold mb-4">Child Track Portal</h1>
        <p className="text-muted-foreground">AI-powered student tracking system</p>
      </div>
    </div>
  );
}
