import { Badge } from "../components/ui/badge";

export default function StudentLife() {
  return (
    <div className="flex flex-col">
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-accent">Student Life</Badge>
          <h1 className="text-5xl font-bold mb-6">Life at SCH</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Sports, Arts, Science and Cultural Activities
          </p>
        </div>
      </section>
    </div>
  );
}
