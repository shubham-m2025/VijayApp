import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Play, Eye } from 'lucide-react';

const VideoCard = ({ video }) => {
  const categoryColors = {
    job: 'bg-blue-100 text-blue-800',
    students: 'bg-green-100 text-green-800',
    funny: 'bg-yellow-100 text-yellow-800',
    social: 'bg-purple-100 text-purple-800'
  };

  const categoryLabels = {
    job: 'नौकरी',
    students: 'छात्र',
    funny: 'मजेदार',
    social: 'सामाजिक'
  };

  return (
    <Card className="group overflow-hidden border-0 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative overflow-hidden aspect-video">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300">
            <Play className="w-8 h-8 text-orange-600 fill-orange-600 ml-1" />
          </div>
        </div>
        <Badge className={`absolute top-3 left-3 ${categoryColors[video.category]} border-0`}>
          {categoryLabels[video.category]}
        </Badge>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2 group-hover:text-orange-600 transition-colors duration-200">
          {video.title}
        </h3>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            {video.views}
          </span>
          <span>{new Date(video.uploadDate).toLocaleDateString('hi-IN')}</span>
        </div>
      </div>
    </Card>
  );
};

export default VideoCard;
