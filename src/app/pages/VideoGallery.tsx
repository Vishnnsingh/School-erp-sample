import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent } from "../components/ui/dialog";
import { Play, Calendar, Eye, ThumbsUp, Video, Filter } from "lucide-react";
import { motion } from "motion/react";

const categories = ["All", "Events", "Sports", "Academic", "Cultural", "Achievements", "Campus Tour"];

const videos = [
  { 
    id: 1, 
    category: "Events", 
    title: "Annual Day Celebration 2025", 
    date: "Dec 15, 2025", 
    views: "2.5K", 
    likes: 145,
    duration: "15:30",
    thumbnail: "school annual day stage performance",
    description: "Highlights from our grand annual day celebration featuring student performances, awards ceremony, and special moments."
  },
  { 
    id: 2, 
    category: "Sports", 
    title: "Inter-School Sports Meet", 
    date: "Jan 20, 2026", 
    views: "1.8K", 
    likes: 98,
    duration: "12:45",
    thumbnail: "school sports competition athletics",
    description: "Exciting moments from the inter-school sports meet showcasing athletic excellence and team spirit."
  },
  { 
    id: 3, 
    category: "Academic", 
    title: "Science Exhibition 2026", 
    date: "Feb 10, 2026", 
    views: "3.2K", 
    likes: 201,
    duration: "18:20",
    thumbnail: "school science fair exhibition projects",
    description: "Students showcasing innovative science projects and experiments at the annual science exhibition."
  },
  { 
    id: 4, 
    category: "Campus Tour", 
    title: "Virtual Campus Tour", 
    date: "Jan 5, 2026", 
    views: "5.6K", 
    likes: 342,
    duration: "8:15",
    thumbnail: "modern school campus building tour",
    description: "Take a virtual tour of our state-of-the-art campus facilities, classrooms, and amenities."
  },
  { 
    id: 5, 
    category: "Cultural", 
    title: "Cultural Festival Highlights", 
    date: "Dec 20, 2025", 
    views: "2.1K", 
    likes: 167,
    duration: "20:10",
    thumbnail: "school cultural dance drama performance",
    description: "Vibrant performances from our cultural festival celebrating diversity and artistic talent."
  },
  { 
    id: 6, 
    category: "Achievements", 
    title: "National Award Ceremony", 
    date: "Feb 15, 2026", 
    views: "1.5K", 
    likes: 89,
    duration: "10:30",
    thumbnail: "students receiving award trophy",
    description: "Our students receiving national-level awards and recognitions for academic and co-curricular excellence."
  },
  { 
    id: 7, 
    category: "Events", 
    title: "Independence Day Celebration", 
    date: "Aug 15, 2025", 
    views: "2.8K", 
    likes: 178,
    duration: "14:25",
    thumbnail: "school independence day flag hoisting",
    description: "Patriotic celebration featuring flag hoisting, cultural programs, and inspiring speeches."
  },
  { 
    id: 8, 
    category: "Sports", 
    title: "Basketball Championship Final", 
    date: "Nov 10, 2025", 
    views: "1.9K", 
    likes: 112,
    duration: "22:40",
    thumbnail: "school basketball game competition",
    description: "Thrilling final match of the inter-house basketball championship with nail-biting moments."
  },
  { 
    id: 9, 
    category: "Academic", 
    title: "Smart Classroom Demo", 
    date: "Jan 15, 2026", 
    views: "4.2K", 
    likes: 256,
    duration: "6:50",
    thumbnail: "digital smart classroom technology",
    description: "Demonstration of our advanced smart classroom technology and digital learning tools."
  },
];

export default function VideoGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState<typeof videos[0] | null>(null);

  const filteredVideos = selectedCategory === "All" 
    ? videos 
    : videos.filter(video => video.category === selectedCategory);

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
            <Video className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Video Gallery</h1>
            <p className="text-xl text-primary-foreground/90">
              Watch highlights and moments from our school events and activities
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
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

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card 
                className="overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 group"
                onClick={() => setSelectedVideo(video)}
              >
                <div className="relative">
                  <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
                    <Play className="relative z-10 h-16 w-16 text-white group-hover:scale-125 transition-transform" />
                    <Badge className="absolute top-3 right-3 bg-black/70 text-white">
                      {video.duration}
                    </Badge>
                    <Badge className="absolute top-3 left-3" variant="secondary">
                      {video.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">{video.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {video.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        <span>{video.views}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{video.likes}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{video.date}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredVideos.length === 0 && (
          <Card className="p-12 text-center">
            <Video className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No videos found</h3>
            <p className="text-muted-foreground">
              Try selecting a different category
            </p>
          </Card>
        )}
      </div>

      {/* Video Player Dialog */}
      <Dialog open={selectedVideo !== null} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-5xl p-0">
          {selectedVideo && (
            <div>
              <div className="aspect-video bg-black flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <Play className="h-24 w-24 mx-auto mb-4" />
                  <p className="text-lg">Video Player</p>
                  <p className="text-sm text-white/60 mt-2">
                    In a production environment, this would embed a video player
                  </p>
                </div>
              </div>
              <div className="p-6">
                <Badge className="mb-3">{selectedVideo.category}</Badge>
                <h2 className="text-2xl font-bold mb-3">{selectedVideo.title}</h2>
                <p className="text-muted-foreground mb-4">{selectedVideo.description}</p>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{selectedVideo.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    <span>{selectedVideo.views} views</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{selectedVideo.likes} likes</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
