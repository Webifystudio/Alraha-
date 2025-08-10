
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { sendVisaApplicationEmail } from '@/lib/mail';
import { useToast } from '@/hooks/use-toast';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type ChatRole = 'user' | 'bot';

interface ChatMessage {
    role: ChatRole;
    content: string;
}

type ChatStep = 'initial' | 'getName' | 'getEmail' | 'sending' | 'completed' | 'failed';

const initialMessages: ChatMessage[] = [
    {
        role: 'bot',
        content: "Hello! I'm here to help you start your Family Visa application. Are you ready to begin?",
    }
];

export const VisaChatBot = () => {
    const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [step, setStep] = useState<ChatStep>('initial');
    const [userDetails, setUserDetails] = useState({ name: '', email: '' });
    const { toast } = useToast();
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const addMessage = (role: ChatRole, content: string) => {
        setMessages(prev => [...prev, { role, content }]);
    };

    const scrollToBottom = () => {
        setTimeout(() => {
            if (scrollAreaRef.current) {
                scrollAreaRef.current.scrollTo({
                    top: scrollAreaRef.current.scrollHeight,
                    behavior: 'smooth',
                });
            }
        }, 100);
    };

    useEffect(scrollToBottom, [messages]);
    
    useEffect(() => {
        const handleNextStep = async () => {
            if (step === 'getName') {
                setIsLoading(true);
                await new Promise(res => setTimeout(res, 500));
                addMessage('bot', 'Great! What is your full name?');
                setIsLoading(false);
            }
            if (step === 'getEmail') {
                setIsLoading(true);
                await new Promise(res => setTimeout(res, 500));
                addMessage('bot', `Thank you, ${userDetails.name}. What is your email address?`);
                setIsLoading(false);
            }
            if (step === 'sending') {
                setIsLoading(true);
                await new Promise(res => setTimeout(res, 500));
                addMessage('bot', 'Perfect. Please wait a moment while I submit your application...');
                
                try {
                    await sendVisaApplicationEmail({ name: userDetails.name, email: userDetails.email });
                    await new Promise(res => setTimeout(res, 1000));
                    addMessage('bot', 'Your application has been submitted successfully! Our team will contact you shortly.');
                    setStep('completed');
                } catch (error) {
                    addMessage('bot', 'I apologize, but there was an error submitting your application. Please try again later or contact us directly.');
                    setStep('failed');
                } finally {
                    setIsLoading(false);
                }
            }
        };
        handleNextStep();
    }, [step, userDetails.name]);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const userInput = input.trim();
        if (!userInput || isLoading) return;

        addMessage('user', userInput);
        setInput('');

        if (step === 'initial') {
            const positiveResponse = /yes|yeah|yep|sure|ok/i.test(userInput);
            if (positiveResponse) {
                setStep('getName');
            } else {
                addMessage('bot', "No problem. If you change your mind, just say 'yes'. For any other questions, please visit our contact page.");
            }
        } else if (step === 'getName') {
            setUserDetails(prev => ({ ...prev, name: userInput }));
            setStep('getEmail');
        } else if (step === 'getEmail') {
             if (/\S+@\S+\.\S+/.test(userInput)) {
                setUserDetails(prev => ({ ...prev, email: userInput }));
                setStep('sending');
            } else {
                 addMessage('bot', "That doesn't look like a valid email address. Could you please provide a correct one?");
            }
        }
    };

    return (
        <div className="flex flex-col h-full bg-background">
            <div className="p-4 border-b flex items-center gap-3">
                <Bot className="h-8 w-8 text-primary" />
                <div>
                    <h2 className="text-lg font-bold">Al Raha Assistant</h2>
                    <p className="text-sm text-muted-foreground">Visa Application</p>
                </div>
            </div>
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                <div className="space-y-4">
                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={cn('flex items-end gap-2', msg.role === 'user' ? 'justify-end' : 'justify-start')}
                        >
                            {msg.role === 'bot' && <Bot className="h-6 w-6 text-primary shrink-0" />}
                            <div className={cn('p-3 rounded-lg max-w-xs md:max-w-md break-words', msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                                {msg.content}
                            </div>
                            {msg.role === 'user' && <User className="h-6 w-6 text-muted-foreground shrink-0" />}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-end gap-2 justify-start">
                            <Bot className="h-6 w-6 text-primary shrink-0" />
                            <div className="p-3 rounded-lg bg-muted flex items-center justify-center">
                                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>
            <div className="p-4 border-t">
                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your message..."
                        autoComplete="off"
                        disabled={isLoading || step === 'completed' || step === 'failed'}
                    />
                    <Button type="submit" size="icon" disabled={isLoading || !input.trim() || step === 'completed' || step === 'failed'}>
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </form>
            </div>
        </div>
    );
};
