import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";

export default function Affiliation() {
  return (
    <div className="flex flex-col">
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-accent">Affiliation</Badge>
          <h1 className="text-5xl font-bold mb-6">Accreditation & Recognition</h1>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold mb-4">CBSE Affiliation</h3>
                <p className="text-muted-foreground mb-2">Affiliation No: 1234567</p>
                <p className="text-muted-foreground">Valid till: 2030</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold mb-4">ISO 9001:2015</h3>
                <p className="text-muted-foreground">Quality Management System Certified</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
