import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useSubmitChatbotEntry } from '../hooks/useQueries';

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
}

export function SqubeAssist() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [showContactForm, setShowContactForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const submitChatbot = useSubmitChatbotEntry();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addBotMessage(
        "Hi! I'm Sqube Assist 👋 Welcome to S QUBE MEDIA HOUSE! How can I help you today? You can ask me about our recording, mixing, and mastering services, or our location and contact information."
      );
    }
  }, [isOpen]);

  const addBotMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'bot',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const addUserMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();

    // Recording services
    if (input.includes('record') || input.includes('recording')) {
      return "We offer professional music recording services with state-of-the-art equipment! Our studio is equipped with high-quality microphones, preamps, and recording software to capture your sound perfectly. Would you like to know more about our other services or book a session?";
    }

    // Mixing services
    if (input.includes('mix') || input.includes('mixing')) {
      return "Our audio mixing services will bring your tracks to life! We balance levels, apply EQ, compression, and effects to create a polished, professional sound. Our experienced engineers ensure every element sits perfectly in the mix. Interested in learning more?";
    }

    // Mastering services
    if (input.includes('master') || input.includes('mastering')) {
      return "Audio mastering is the final touch that makes your music ready for distribution! We optimize loudness, enhance clarity, and ensure your tracks sound great on all playback systems. It's the professional polish your music deserves!";
    }

    // Services general
    if (input.includes('service') || input.includes('what do you')) {
      return "We offer three main services: 🎤 Music Recording - Professional recording with top-tier equipment, 🎚️ Audio Mixing - Expert mixing to balance and enhance your tracks, 🎵 Audio Mastering - Final polish for distribution-ready sound. Which service interests you?";
    }

    // Location
    if (input.includes('location') || input.includes('where') || input.includes('address')) {
      return "We're located in Meenkulam, Anchal, Kollam. It's a great location with easy access and a peaceful environment perfect for creative work. Would you like directions or want to schedule a visit?";
    }

    // Contact
    if (input.includes('contact') || input.includes('phone') || input.includes('call') || input.includes('reach')) {
      return "You can reach us at +91 9496695693. We're also active on YouTube (@SQUBEMEDIAHOUSE) and Instagram. Would you like to leave your contact information so we can get back to you?";
    }

    // Pricing
    if (input.includes('price') || input.includes('cost') || input.includes('rate') || input.includes('how much')) {
      return "Our pricing varies depending on the service and project requirements. For accurate pricing tailored to your needs, I'd recommend getting in touch directly. Would you like to leave your contact information so our team can provide you with a detailed quote?";
    }

    // Hours/timing
    if (input.includes('hour') || input.includes('time') || input.includes('open') || input.includes('available')) {
      return "For studio hours and availability, it's best to contact us directly at +91 9496695693. We're flexible and can often accommodate your schedule. Would you like to leave your details for a callback?";
    }

    // Booking
    if (input.includes('book') || input.includes('appointment') || input.includes('schedule') || input.includes('session')) {
      return "Great! To book a session, please call us at +91 9496695693 or leave your contact information here, and we'll get back to you shortly to schedule your session. What works best for you?";
    }

    // Equipment
    if (input.includes('equipment') || input.includes('gear') || input.includes('studio')) {
      return "Our studio is equipped with professional-grade equipment including high-quality microphones, preamps, audio interfaces, and industry-standard DAWs. We also have a Mac mini setup for efficient workflow. You can check out our gallery to see more of our facilities!";
    }

    // Get in touch
    if (input.includes('get in touch') || input.includes('contact me') || input.includes('reach out')) {
      return "I'd be happy to help you get in touch with our team! Could you please share your name and email address? We'll reach out to you soon.";
    }

    // Greetings
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return "Hello! 👋 How can I assist you today? Feel free to ask about our recording, mixing, or mastering services!";
    }

    // Thanks
    if (input.includes('thank') || input.includes('thanks')) {
      return "You're welcome! Is there anything else you'd like to know about S QUBE MEDIA HOUSE?";
    }

    // Default response
    return "I'm here to help! You can ask me about our recording, mixing, and mastering services, our location in Meenkulam, Anchal, Kollam, or how to contact us. If you'd like to get in touch directly, I can collect your contact information. What would you like to know?";
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    addUserMessage(inputValue);
    const response = getBotResponse(inputValue);

    setTimeout(() => {
      addBotMessage(response);

      // Check if we should show contact form
      if (
        inputValue.toLowerCase().includes('contact me') ||
        inputValue.toLowerCase().includes('get in touch') ||
        inputValue.toLowerCase().includes('leave my details') ||
        inputValue.toLowerCase().includes('callback')
      ) {
        setTimeout(() => {
          setShowContactForm(true);
        }, 500);
      }
    }, 800);

    setInputValue('');
  };

  const handleSubmitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) return;

    const conversationSummary = messages
      .map((msg) => `${msg.sender === 'user' ? 'User' : 'Bot'}: ${msg.text}`)
      .join('\n');

    try {
      await submitChatbot.mutateAsync({
        name: userName,
        email: userEmail,
        conversationSummary,
      });

      addBotMessage(
        `Thank you, ${userName}! We've received your information and will get back to you at ${userEmail} soon. Have a great day! 🎵`
      );
      setShowContactForm(false);
      setIsSubmitted(true);
    } catch (error) {
      addBotMessage(
        "I'm sorry, there was an error submitting your information. Please try calling us directly at +91 9496695693."
      );
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50 bg-primary hover:bg-primary/90"
          aria-label="Open Sqube Assist chat"
        >
          <MessageCircle className="h-6 w-6 animate-pulse" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-[380px] h-[600px] shadow-2xl z-50 flex flex-col border-2 border-primary/20">
          <CardHeader className="bg-gradient-to-r from-primary to-accent text-primary-foreground p-4 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold">Sqube Assist</CardTitle>
                  <p className="text-xs text-primary-foreground/80">Always here to help</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-primary-foreground hover:bg-primary-foreground/20"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border text-card-foreground'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className="text-xs opacity-60 mt-1">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}

            {showContactForm && !isSubmitted && (
              <div className="bg-card border border-border rounded-lg p-4 space-y-3">
                <p className="text-sm font-medium">Please share your details:</p>
                <form onSubmit={handleSubmitContact} className="space-y-3">
                  <Input
                    placeholder="Your Name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    className="text-sm"
                  />
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    required
                    className="text-sm"
                  />
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={submitChatbot.isPending}
                  >
                    {submitChatbot.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit'
                    )}
                  </Button>
                </form>
              </div>
            )}

            <div ref={messagesEndRef} />
          </CardContent>

          <div className="p-4 border-t border-border bg-background">
            <div className="flex gap-2">
              <Input
                placeholder="Type your message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                size="icon"
                disabled={!inputValue.trim()}
                className="bg-primary hover:bg-primary/90"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}
