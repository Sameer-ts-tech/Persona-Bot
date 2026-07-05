import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [persona, setPersona] = useState('hitesh');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: input, persona }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessages(prev => [...prev, { role: 'bot', content: data.reply }]);
      } else {
        setMessages(prev => [...prev, { role: 'bot', content: `Error: ${data.error}` }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', content: 'Network error. Make sure the backend is running.' }]);
    } finally {
      setLoading(false);
    }
  };

  const currentAvatar = persona === 'hitesh' ? 'HC' : 'PG';
  const currentName = persona === 'hitesh' ? 'Hitesh Choudhary' : 'Piyush Garg';
  const currentAvatarUrl = persona === 'hitesh' ? 'https://github.com/hiteshchoudhary.png' : 'https://github.com/piyushgarg-dev.png';

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-neutral-900 border-neutral-800 text-neutral-100 shadow-2xl">
        <CardHeader className="flex flex-row items-center justify-between border-b border-neutral-800 pb-4">
          <div className="flex items-center space-x-4">
            <Avatar className="h-12 w-12 ring-2 ring-neutral-700">
              <AvatarImage src={currentAvatarUrl} alt={currentName} />
              <AvatarFallback className="bg-neutral-800 text-neutral-300">{currentAvatar}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-xl font-bold">{currentName}</CardTitle>
              <p className="text-sm text-neutral-400">AI Persona Bot</p>
            </div>
          </div>
          <Select value={persona} onValueChange={setPersona}>
            <SelectTrigger className="w-[180px] bg-neutral-800 border-neutral-700">
              <SelectValue placeholder="Select Persona" />
            </SelectTrigger>
            <SelectContent className="bg-neutral-800 border-neutral-700 text-neutral-100">
              <SelectItem value="hitesh">Hitesh Choudhary</SelectItem>
              <SelectItem value="piyush">Piyush Garg</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        
        <CardContent className="p-0">
          <ScrollArea className="h-[60vh] p-4" ref={scrollRef}>
            <div className="flex flex-col space-y-4">
              {messages.length === 0 && (
                <div className="text-center text-neutral-500 mt-10">
                  Send a message to start chatting with {currentName}!
                </div>
              )}
              {messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                      msg.role === 'user' 
                        ? 'bg-blue-600 text-white rounded-br-none' 
                        : 'bg-neutral-800 text-neutral-200 rounded-bl-none'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      msg.content
                    ) : (
                      <div className="prose prose-invert prose-sm max-w-none">
                        <ReactMarkdown>
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-neutral-800 text-neutral-400 rounded-2xl rounded-bl-none px-4 py-2 text-sm animate-pulse">
                    Thinking...
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>

        <CardFooter className="pt-4 border-t border-neutral-800">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }} 
            className="flex w-full space-x-2"
          >
            <Input 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              placeholder={`Message ${currentName}...`} 
              className="flex-1 bg-neutral-800 border-neutral-700 text-neutral-100 placeholder:text-neutral-500 focus-visible:ring-blue-500"
              disabled={loading}
            />
            <Button 
              type="submit" 
              disabled={loading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Send
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
