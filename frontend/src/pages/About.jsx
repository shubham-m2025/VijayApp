import React from 'react';
import { Card } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { Button } from '../components/ui/button';
import { 
  User, 
  Target, 
  Heart, 
  Mic, 
  Camera,
  TrendingUp,
  Users,
  MapPin
} from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Authenticity',
      description: 'असली लोग, असली बातें - बिना किसी scripting के'
    },
    {
      icon: Users,
      title: 'Inclusivity',
      description: 'हर वर्ग, हर समुदाय की आवाज़ को मंच देना'
    },
    {
      icon: TrendingUp,
      title: 'Impact',
      description: 'समाज में सकारात्मक बदलाव लाना'
    }
  ];

  const journey = [
    {
      year: '2023',
      title: 'The Beginning',
      description: 'पहला street interview और channel की शुरुआत'
    },
    {
      year: '2024',
      title: 'Growing Strong',
      description: '50K+ subscribers और 5M+ views का milestone'
    },
    {
      year: '2025',
      title: 'Expanding Horizons',
      description: '25+ cities cover किए और नए topics explore किए'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <User className="w-4 h-4" />
            <span>About Us</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Meet Vijay & The Team
          </h1>
          <p className="text-xl text-gray-600">
            Real voices से शुरू हुआ एक सफर
          </p>
        </div>

        {/* Main About Card */}
        <Card className="max-w-4xl mx-auto p-8 md:p-12 mb-12 border-0 shadow-xl bg-gradient-to-br from-white to-orange-50">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-orange-500 to-coral-600 flex items-center justify-center flex-shrink-0 shadow-2xl">
              <Camera className="w-24 h-24 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Who is Vijay?</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Main Vijay hoon, aur main ek simple storyteller hoon jo public से baat karta hai. 
                Mera manna hai ki har insaan ki ek kahani hoti hai, ek opinion hoti hai, 
                jo sunnne layak hai.
              </p>
              <p className="text-gray-600 leading-relaxed">
                2023 में एक camera और passion के साथ शुरू किया था यह journey। 
                आज हम हज़ारों लोगों की आवाज़ बन चुके हैं और समाज की असली तस्वीर 
                दिखा रहे हैं।
              </p>
            </div>
          </div>
        </Card>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center mb-4">
              <Target className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              आम लोगों की असली बातों को बिना किसी filter के दुनिया के सामने लाना। 
              हम चाहते हैं कि हर व्यक्ति की राय सुनी जाए और समाज में वास्तविक 
              संवाद स्थापित हो।
            </p>
          </Card>

          <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center mb-4">
              <Mic className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">What We Do</h3>
            <p className="text-gray-700 leading-relaxed">
              हम streets पर जाते हैं, colleges में, offices में, markets में - 
              जहाँ आम लोग होते हैं। उनसे पूछते हैं वो questions जो सबके मन में होते हैं। 
              Public reactions, street interviews, और social experiments।
            </p>
          </Card>
        </div>

        {/* Values Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600">जिन principles पर हम काम करते हैं</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="p-6 text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-coral-600 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Journey Timeline */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-gray-600">कैसे हम यहाँ तक पहुंचे</p>
          </div>

          <div className="space-y-8">
            {journey.map((milestone, index) => (
              <Card key={index} className="p-6 md:p-8 border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-coral-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                    <p className="text-gray-700">{milestone.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <Card className="max-w-4xl mx-auto p-8 md:p-12 bg-gradient-to-r from-orange-600 to-coral-600 border-0 shadow-2xl text-white text-center">
          <MapPin className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join Our Journey
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            हमारे साथ जुड़ें और बनें इस movement का हिस्सा। 
            आपकी आवाज़ मायने रखती है!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              variant="secondary"
              className="bg-white text-orange-600 hover:bg-orange-50"
            >
              Subscribe on YouTube
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10"
            >
              Follow on Instagram
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default About;
