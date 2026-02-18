import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';
import { MessageSquare, Send, CheckCircle, Users } from 'lucide-react';
import { testimonials } from '../mock';

const SubmitOpinion = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    opinion: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Opinion Submitted! 🎉",
        description: "आपकी राय successfully submit हो गई है। Thank you for sharing!",
      });
      setFormData({ name: '', city: '', opinion: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <MessageSquare className="w-4 h-4" />
            <span>Your Voice Matters</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Submit Your Opinion
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            आपकी राय हमारे लिए important है। अपनी बात share करें!
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Opinion Form */}
          <Card className="p-8 border-0 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Send className="w-6 h-6 text-orange-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Share Your Thoughts
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Your Name *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="आपका नाम"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  name="city"
                  type="text"
                  placeholder="आपका शहर"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="opinion">Your Opinion *</Label>
                <Textarea
                  id="opinion"
                  name="opinion"
                  placeholder="अपनी राय यहाँ लिखें... किसी भी topic पर आप क्या सोचते हैं?"
                  value={formData.opinion}
                  onChange={handleChange}
                  required
                  rows={8}
                  className="mt-2"
                />
                <p className="text-sm text-gray-500 mt-2">
                  कम से कम 50 characters लिखें। Be honest and respectful.
                </p>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-orange-500 to-coral-600 hover:from-orange-600 hover:to-coral-700 text-white text-lg py-6"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Opinion'}
                <Send className="w-5 h-5 ml-2" />
              </Button>
            </form>
          </Card>

          {/* Info Section */}
          <div className="space-y-6">
            {/* How it works */}
            <Card className="p-8 border-0 shadow-xl bg-gradient-to-br from-white to-orange-50">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                What Happens Next?
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-orange-600">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Review</h3>
                    <p className="text-gray-600 text-sm">
                      हम आपकी राय को ध्यान से पढ़ेंगे और review करेंगे
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-orange-600">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Feature</h3>
                    <p className="text-gray-600 text-sm">
                      Selected opinions को हम अपने videos में feature कर सकते हैं
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-orange-600">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Showcase</h3>
                    <p className="text-gray-600 text-sm">
                      आपकी राय website पर भी display की जा सकती है
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Guidelines */}
            <Card className="p-8 border-0 shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-orange-600" />
                <h2 className="text-xl font-bold text-gray-900">Guidelines</h2>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">✓</span>
                  <span>अपनी honest राय दें</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">✓</span>
                  <span>Respectful language use करें</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">✓</span>
                  <span>किसी भी topic पर बात कर सकते हैं</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">✓</span>
                  <span>Offensive या hateful content avoid करें</span>
                </li>
              </ul>
            </Card>

            {/* Recent Testimonials */}
            <Card className="p-8 border-0 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-6 h-6 text-orange-600" />
                <h2 className="text-xl font-bold text-gray-900">
                  Recent Opinions
                </h2>
              </div>
              <div className="space-y-4">
                {testimonials.slice(0, 2).map((item) => (
                  <div key={item.id} className="p-4 bg-orange-50 rounded-lg">
                    <p className="text-gray-700 text-sm mb-2 italic">"{item.opinion}"</p>
                    <p className="text-xs text-gray-500">
                      - {item.name}, {item.city}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitOpinion;
