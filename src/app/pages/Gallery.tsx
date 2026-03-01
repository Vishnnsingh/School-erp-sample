import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent } from "../components/ui/dialog";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Image, Calendar, MapPin, X, ChevronLeft, ChevronRight, Grid3x3, Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const categories = ["All", "Events", "Sports", "Classrooms", "Campus", "Cultural", "Achievements"];

const galleryImages = [
  { id: 1, category: "Events", title: "Annual Day 2025", date: "Dec 15, 2025", location: "Main Auditorium", image: "school annual day celebration" },
  { id: 2, category: "Sports", title: "Sports Day Championship", date: "Jan 20, 2026", location: "Sports Ground", image: "school sports day race" },
  { id: 3, category: "Classrooms", title: "Smart Classroom", date: "Feb 10, 2026", location: "Building A", image: "modern smart classroom" },
  { id: 4, category: "Campus", title: "School Campus View", date: "Jan 5, 2026", location: "Main Campus", image: "beautiful school campus aerial" },
  { id: 5, category: "Cultural", title: "Dance Performance", date: "Dec 20, 2025", location: "Main Hall", image: "school cultural dance performance" },
  { id: 6, category: "Achievements", title: "Science Exhibition Winners", date: "Feb 15, 2026", location: "Science Lab", image: "students science exhibition award" },
  { id: 7, category: "Events", title: "Independence Day Celebration", date: "Aug 15, 2025", location: "School Ground", image: "school independence day flag" },
  { id: 8, category: "Sports", title: "Basketball Tournament", date: "Nov 10, 2025", location: "Basketball Court", image: "school basketball tournament" },
  { id: 9, category: "Classrooms", title: "Computer Lab", date: "Jan 15, 2026", location: "Building B", image: "modern computer lab students" },
  { id: 10, category: "Campus", title: "Library Interior", date: "Feb 1, 2026", location: "Library Block", image: "modern school library reading" },
  { id: 11, category: "Cultural", title: "Music Concert", date: "Jan 25, 2026", location: "Auditorium", image: "school music concert orchestra" },
  { id: 12, category: "Achievements", title: "Math Olympiad Winners", date: "Feb 20, 2026", location: "Principal Office", image: "students holding trophy certificate" },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "masonry">("grid");
  const [imageUrls, setImageUrls] = useState<Record<number, string>>({});

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const handleImageLoad = async (id: number, query: string) => {
    if (!imageUrls[id]) {
      try {
        const response = await fetch(`https://source.unsplash.com/800x600/?${encodeURIComponent(query)}`);
        setImageUrls(prev => ({ ...prev, [id]: response.url }));
      } catch (error) {
        console.error("Failed to load image:", error);
      }
    }
  };

  const openLightbox = (index: number) => {
    const imageIndex = filteredImages.findIndex(img => img.id === index);
    setSelectedImage(imageIndex);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Image className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Photo Gallery</h1>
            <p className="text-xl text-primary-foreground/90">
              Capturing moments, memories, and milestones of our school journey
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Filters and View Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("grid")}
            >
              <Grid3x3 className="h-5 w-5" />
            </Button>
            <Button
              variant={viewMode === "masonry" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("masonry")}
            >
              <Layers className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"}>
          {filteredImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={viewMode === "masonry" ? "break-inside-avoid" : ""}
            >
              <Card 
                className="overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 group"
                onClick={() => openLightbox(item.id)}
              >
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={`https://source.unsplash.com/800x600/?${encodeURIComponent(item.image)}`}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <Badge className="mb-2">{item.category}</Badge>
                      <h3 className="font-bold text-lg">{item.title}</h3>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{item.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <Card className="p-12 text-center">
            <Image className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No images found</h3>
            <p className="text-muted-foreground">
              Try selecting a different category
            </p>
          </Card>
        )}
      </div>

      {/* Lightbox */}
      <Dialog open={selectedImage !== null} onOpenChange={() => closeLightbox()}>
        <DialogContent className="max-w-5xl p-0 bg-black/95">
          {selectedImage !== null && (
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-50 text-white hover:bg-white/20"
                onClick={closeLightbox}
              >
                <X className="h-6 w-6" />
              </Button>
              
              <div className="relative">
                <ImageWithFallback
                  src={`https://source.unsplash.com/1200x800/?${encodeURIComponent(filteredImages[selectedImage].image)}`}
                  alt={filteredImages[selectedImage].title}
                  className="w-full max-h-[80vh] object-contain"
                />
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                  onClick={goToPrevious}
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                  onClick={goToNext}
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>
              </div>
              
              <div className="bg-black/80 text-white p-6">
                <Badge className="mb-2">{filteredImages[selectedImage].category}</Badge>
                <h3 className="text-2xl font-bold mb-2">{filteredImages[selectedImage].title}</h3>
                <div className="flex items-center gap-4 text-sm text-white/80">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{filteredImages[selectedImage].date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{filteredImages[selectedImage].location}</span>
                  </div>
                </div>
                <div className="mt-4 text-sm text-white/60">
                  Image {selectedImage + 1} of {filteredImages.length}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
