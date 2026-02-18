import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import VideoCard from '../components/VideoCard';
import { mockVideos, categories } from '../mock';
import { Video, Filter } from 'lucide-react';

const Videos = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredVideos = selectedCategory === 'all' 
    ? mockVideos 
    : mockVideos.filter(video => video.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Video className="w-4 h-4" />
            <span>All Videos</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Video Gallery
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            हमारे सभी public reactions और street interviews को देखें
          </p>
        </div>

        {/* Category Filter */}
        <Card className="p-6 mb-8 border-0 shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-semibold text-gray-900">Filter by Category</h2>
          </div>
          
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 gap-2 bg-transparent h-auto p-0">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.value}
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-coral-600 data-[state=active]:text-white border border-gray-200 hover:border-orange-300 transition-all duration-200"
                >
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </Card>

        {/* Video Grid */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredVideos.length}</span> videos
            {selectedCategory !== 'all' && (
              <span> in <span className="font-semibold text-orange-600">
                {categories.find(c => c.value === selectedCategory)?.label}
              </span> category</span>
            )}
          </p>
        </div>

        {filteredVideos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center border-0 shadow-lg">
            <Video className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Videos Found</h3>
            <p className="text-gray-600 mb-6">
              इस category में अभी कोई video नहीं है।
            </p>
            <Button
              onClick={() => setSelectedCategory('all')}
              className="bg-gradient-to-r from-orange-500 to-coral-600 text-white"
            >
              View All Videos
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Videos;
