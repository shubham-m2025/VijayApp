import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import VideoCard from '../components/VideoCard';
import { latestVideos, featuredVideos, stats } from '../mock';
import { 
  Youtube, 
  ArrowRight, 
  Sparkles, 
  Video, 
  Users, 
  Eye, 
  MapPin,
  MessageSquare,
  TrendingUp
} from 'lucide-react';

const Home = () => {
  const iconMap = {
    video: Video,
    users: Users,
    eye: Eye,
    map: MapPin
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-coral-50 py-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMDMiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-6 animate-in fade-in slide-in-from-top-4 duration-700">
              <Sparkles className="w-4 h-4" />
              <span>Real Voices, Real Stories</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 animate-in fade-in slide-in-from-top-6 duration-700 delay-150">
              Talk With{' '}
              <span className="bg-gradient-to-r from-orange-600 to-coral-600 bg-clip-text text-transparent">
                Vijay
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-top-8 duration-700 delay-300">
              असली लोगों की असली बातें, बिना किसी filter के।
              <br />
              <span className="text-lg text-gray-500">Real public opinions, real questions</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-top-10 duration-700 delay-500">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-coral-600 hover:from-orange-600 hover:to-coral-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 text-lg px-8"
                onClick={() => window.open('https://youtube.com', '_blank')}
              >
                <Youtube className="w-5 h-5 mr-2" />
                Subscribe Now
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-orange-600 text-orange-600 hover:bg-orange-50 text-lg px-8"
                asChild
              >
                <Link to="/videos">
                  Watch Videos
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = iconMap[stat.icon];
              return (
                <div 
                  key={index}
                  className="text-center p-6 rounded-xl hover:bg-orange-50 transition-colors duration-300 group"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-100 text-orange-600 mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Videos Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Latest Videos
              </h2>
              <p className="text-gray-600">हमारे नवीनतम public reactions और interviews</p>
            </div>
            <Button 
              variant="outline"
              className="hidden md:flex border-orange-600 text-orange-600 hover:bg-orange-50"
              asChild
            >
              <Link to="/videos">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Button 
              variant="outline"
              className="border-orange-600 text-orange-600 hover:bg-orange-50 w-full"
              asChild
            >
              <Link to="/videos">
                View All Videos
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Videos Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <TrendingUp className="w-4 h-4" />
              <span>Most Viewed</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Featured Videos
            </h2>
            <p className="text-gray-600">हमारे सबसे popular और viral videos</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      {/* About Short Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 md:p-12 shadow-xl border-0 bg-gradient-to-br from-white to-orange-50">
              <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  About Talk With Vijay
                </h2>
                <Separator className="my-6 max-w-xs mx-auto" />
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  हम लाते हैं आम लोगों की असली सोच और opinions, बिना किसी filter या editing के। 
                  हमारा मकसद है समाज की सच्चाई को सामने लाना और लोगों की आवाज़ को बुलंद करना।
                </p>
                <p className="text-gray-600 mb-8">
                  Street interviews, public reactions, और real conversations - यही है हमारी पहचान।
                </p>
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-coral-600 hover:from-orange-600 hover:to-coral-700 text-white"
                  asChild
                >
                  <Link to="/about">
                    Know More About Us
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-coral-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <MessageSquare className="w-16 h-16 mx-auto mb-6 animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              अपनी राय हमारे साथ शेयर करें!
            </h2>
            <p className="text-xl text-orange-100 mb-8">
              आपकी opinion matter करती है। हमें बताएं आप क्या सोचते हैं।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                variant="secondary"
                className="bg-white text-orange-600 hover:bg-orange-50 text-lg px-8"
                asChild
              >
                <Link to="/submit-opinion">
                  Submit Your Opinion
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 text-lg px-8"
                asChild
              >
                <Link to="/support">
                  Support Our Work
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
