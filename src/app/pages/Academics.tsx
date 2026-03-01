import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { BookOpen, Users, FileText } from "lucide-react";

export default function Academics() {
  return (
    <div className="flex flex-col">
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-accent">Academics</Badge>
          <h1 className="text-5xl font-bold mb-6">Academic Excellence</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            CBSE affiliated curriculum with focus on holistic development
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, title: "CBSE Curriculum", desc: "Following the latest CBSE guidelines" },
              { icon: Users, title: "Experienced Faculty", desc: "150+ qualified teachers" },
              { icon: FileText, title: "Learning Resources", desc: "Modern teaching aids and digital content" }
            ].map((item) => (
              <Card key={item.title}>
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-accent/10 mx-auto mb-4 flex items-center justify-center">
                    <item.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
