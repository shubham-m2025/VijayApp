import React from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { Heart, Coffee, QrCode, Copy, CheckCircle } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Support = () => {
  const { toast } = useToast();
  const upiId = 'talkwithvijay@upi';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(upiId);
    toast({
      title: "Copied! ✅",
      description: "UPI ID copied to clipboard",
    });
  };

  const supportReasons = [
    {
      icon: Heart,
      title: 'Support Content Creation',
      description: 'हमारे quality content को support करें'
    },
    {
      icon: Coffee,
      title: 'Help Us Grow',
      description: 'More cities, more stories, better equipment'
    },
    {
      icon: CheckCircle,
      title: 'Make Impact',
      description: 'Real voices को platform देने में मदद करें'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Heart className="w-4 h-4" />
            <span>Support Us</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Support Our Work
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            अगर आपको हमारा content पसंद आता है, तो आप हमें support कर सकते हैं ❤️
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Main Support Card */}
          <Card className="p-8 md:p-12 mb-8 border-0 shadow-2xl bg-gradient-to-br from-white to-orange-50">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* QR Code Section */}
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Scan to Pay
                </h2>
                <div className="inline-block p-6 bg-white rounded-2xl shadow-lg">
                  <div className="w-64 h-64 bg-gradient-to-br from-orange-100 to-coral-100 rounded-xl flex items-center justify-center">
                    <QrCode className="w-32 h-32 text-orange-600" />
                  </div>
                  <p className="text-sm text-gray-500 mt-4">
                    UPI QR Code
                  </p>
                </div>
              </div>

              {/* UPI ID Section */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  या UPI ID से भेजें
                </h2>
                <Card className="p-6 bg-white border-2 border-orange-200">
                  <Label className="text-sm text-gray-600 mb-2 block">UPI ID</Label>
                  <div className="flex gap-2">
                    <div className="flex-1 px-4 py-3 bg-gray-50 rounded-lg font-mono text-gray-900 border border-gray-200">
                      {upiId}
                    </div>
                    <Button
                      onClick={copyToClipboard}
                      variant="outline"
                      className="border-orange-600 text-orange-600 hover:bg-orange-50"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>

                <Separator className="my-6" />

                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">
                    आपकी support से:
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600 mt-1">•</span>
                      <span>Better camera और equipment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600 mt-1">•</span>
                      <span>ज़्यादा cities cover कर पाएंगे</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600 mt-1">•</span>
                      <span>Regular quality content deliver कर पाएंगे</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600 mt-1">•</span>
                      <span>Team expand कर सकते हैं</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>

          {/* Why Support Section */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {supportReasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <Card key={index} className="p-6 text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-coral-600 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{reason.title}</h3>
                  <p className="text-gray-600">{reason.description}</p>
                </Card>
              );
            })}
          </div>

          {/* Thank You Card */}
          <Card className="p-8 bg-gradient-to-r from-orange-600 to-coral-600 border-0 shadow-2xl text-white text-center">
            <Heart className="w-16 h-16 mx-auto mb-4 fill-white" />
            <h2 className="text-3xl font-bold mb-4">
              Thank You! 🙏
            </h2>
            <p className="text-xl text-orange-100 mb-6 max-w-2xl mx-auto">
              आपकी हर छोटी से छोटी support हमारे लिए बहुत मायने रखती है। 
              आप हमारी journey का important हिस्सा हैं।
            </p>
            <p className="text-orange-200">
              Support ना भी कर पाएं तो कोई बात नहीं - आपका प्यार और views ही काफी हैं! ❤️
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

// Adding Label component since it's used
const Label = ({ children, className = '', ...props }) => (
  <label className={`text-sm font-medium ${className}`} {...props}>
    {children}
  </label>
);

export default Support;
