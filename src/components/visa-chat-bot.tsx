
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { sendVisaApplicationEmail } from '@/lib/mail';
import { useToast } from '@/hooks/use-toast';
import { Send, Bot, User, Loader2, FileText, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

type ChatRole = 'user' | 'bot' | 'system';

interface ChatMessage {
    role: ChatRole;
    content: string | React.ReactNode;
}

type ChatStep = 'initial' | 'getName' | 'getEmail' | 'getPhone' | 'getRelation' | 'showDocuments' | 'sending' | 'completed' | 'failed';

const initialMessages: ChatMessage[] = [
    {
        role: 'bot',
        content: "Hello! I'm here to help you start your Visa application. Are you ready to begin?",
    }
];

export const VisaChatBot = () => {
    const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [step, setStep] = useState<ChatStep>('initial');
    const [userDetails, setUserDetails] = useState({ name: '', email: '', phone: '', relation: '' });
    const { toast } = useToast();
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const addMessage = (role: ChatRole, content: string | React.ReactNode) => {
        setMessages(prev => [...prev, { role, content }]);
    };
    
    const scrollToBottom = () => {
        setTimeout(() => {
             const scrollable = scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]');
            if (scrollable) {
                scrollable.scrollTo({
                    top: scrollable.scrollHeight,
                    behavior: 'smooth',
                });
            }
        }, 100);
    };

    useEffect(scrollToBottom, [messages]);
    
    const handleNextStep = async (currentStep: ChatStep, detail?: string) => {
        setIsLoading(true);
        await new Promise(res => setTimeout(res, 500));
        let nextStep = currentStep;

        switch (currentStep) {
            case 'initial':
                 addMessage('bot', 'Great! What is your full name?');
                 nextStep = 'getName';
                 break;
            case 'getName':
                addMessage('bot', `Thank you, ${detail}. What is your email address?`);
                nextStep = 'getEmail';
                break;
            case 'getEmail':
                addMessage('bot', `Thanks. What is a good contact number to reach you at?`);
                nextStep = 'getPhone';
                break;
            case 'getPhone':
                 addMessage('bot', `Perfect. Who is this visa application for?`);
                 addMessage('system', 
                    <RadioGroup onValueChange={(value) => {
                        setUserDetails(prev => ({ ...prev, relation: value }));
                        addMessage('user', `Application for: ${value}`);
                        handleNextStep('getRelation', value);
                    }} className="bg-muted p-4 rounded-lg">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Wife" id="r1" />
                            <Label htmlFor="r1">Wife</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Child" id="r2" />
                            <Label htmlFor="r2">Child</Label>
                        </div>
                         <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Company Visa" id="r3" />
                            <Label htmlFor="r3">Company Visa (for Business Setup)</Label>
                        </div>
                    </RadioGroup>
                );
                 nextStep = 'getRelation';
                break;
            case 'getRelation':
                 const documentsForWife = [
                    "Sponsor's Passport & Visa copy",
                    "Sponsor's Emirates ID copy",
                    "Wife's Passport copy",
                    "Wife's Photo (white background)",
                    "Attested Marriage Certificate",
                ];
                const documentsForChild = [
                    "Sponsor's Passport & Visa copy",
                    "Sponsor's Emirates ID copy",
                    "Child's Passport copy",
                    "Child's Photo (white background)",
                    "Attested Birth Certificate",
                    "Sponsor's Labour Contract / Salary Certificate"
                ];
                const documentsForCompany = [
                    "Company visa for business setup",
                    "Passport",
                    "Emirates ID",
                    "Visa copy"
                ];

                let documentList: string[] = [];
                if(detail === 'Wife') documentList = documentsForWife;
                else if (detail === 'Child') documentList = documentsForChild;
                else if (detail === 'Company Visa') documentList = documentsForCompany;
                
                addMessage('bot', (
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 font-semibold">
                           <FileText className="h-5 w-5 text-primary"/> 
                           Required Documents for {detail}:
                        </div>
                        <ul className="space-y-2 text-sm pl-4">
                            {documentList.map((doc, i) => (
                                <li key={i} className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    <span>{doc}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-xs pt-2">Our team will contact you to collect these documents. Please confirm to proceed.</p>
                    </div>
                ));
                 addMessage('system', 
                    <Button onClick={() => {
                        addMessage('user', 'Confirmed, please proceed.');
                        handleNextStep('showDocuments');
                    }}>
                        Confirm and Submit Application
                    </Button>
                );
                nextStep = 'showDocuments';
                break;

            case 'showDocuments':
                addMessage('bot', 'Excellent. Please wait a moment while I submit your initial application...');
                try {
                    await sendVisaApplicationEmail({ 
                        name: userDetails.name, 
                        email: userDetails.email,
                        phone: userDetails.phone,
                        relation: userDetails.relation 
                    });
                    await new Promise(res => setTimeout(res, 1000));
                    addMessage('bot', 'Your application has been submitted successfully! Our team will contact you at your email address shortly with the next steps.');
                    nextStep = 'completed';
                } catch (error) {
                    addMessage('bot', 'I apologize, but there was an error submitting your application. Please try again later or contact us directly.');
                    nextStep = 'failed';
                }
                break;
        }
        setStep(nextStep);
        setIsLoading(false);
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const userInput = input.trim();
        if (!userInput || isLoading) return;

        addMessage('user', userInput);
        setInput('');

        if (step === 'initial') {
            const positiveResponse = /yes|yeah|yep|sure|ok|ready/i.test(userInput);
            if (positiveResponse) {
                handleNextStep('initial');
            } else {
                addMessage('bot', "No problem. If you change your mind, just say 'yes'. For any other questions, please visit our contact page.");
            }
        } else if (step === 'getName') {
            setUserDetails(prev => ({ ...prev, name: userInput }));
            handleNextStep('getName', userInput);
        } else if (step === 'getEmail') {
             if (/\S+@\S+\.\S+/.test(userInput)) {
                setUserDetails(prev => ({ ...prev, email: userInput }));
                handleNextStep('getEmail');
            } else {
                 addMessage('bot', "That doesn't look like a valid email address. Could you please provide a correct one?");
            }
        } else if (step === 'getPhone') {
            setUserDetails(prev => ({ ...prev, phone: userInput }));
            handleNextStep('getPhone');
        }
    };
    
    const isInputDisabled = () => {
       return isLoading || step === 'getRelation' || step === 'showDocuments' || step === 'sending' || step === 'completed' || step === 'failed';
    }

    return (
        <div className="flex flex-col h-full bg-background">
            <div className="p-4 border-b flex items-center gap-3 bg-muted/50">
                 <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bot className="h-7 w-7 text-primary" />
                </div>
                <div>
                    <h2 className="text-lg font-bold">mtx</h2>
                    <p className="text-sm text-muted-foreground">Family Visa Assistant</p>
                </div>
            </div>
            <ScrollArea className="flex-1" ref={scrollAreaRef}>
                <div className="space-y-4 p-4">
                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={cn('flex items-end gap-2', msg.role === 'user' ? 'justify-end' : 'justify-start')}
                        >
                            {msg.role === 'bot' && <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0"><Bot className="h-5 w-5 text-primary" /></div>}
                            <div className={cn(
                                'p-3 rounded-lg max-w-xs md:max-w-md break-words shadow-sm', 
                                msg.role === 'user' && 'bg-primary text-primary-foreground',
                                msg.role === 'bot' && 'bg-muted',
                                msg.role === 'system' && 'bg-transparent p-0 shadow-none'
                                )}>
                                {msg.content}
                            </div>
                             {msg.role === 'user' && <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0"><User className="h-5 w-5 text-muted-foreground" /></div>}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-end gap-2 justify-start">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0"><Bot className="h-5 w-5 text-primary" /></div>
                            <div className="p-3 rounded-lg bg-muted flex items-center justify-center shadow-sm">
                                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>
            <div className="p-4 border-t bg-muted/50">
                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={isInputDisabled() ? "Please follow the steps above" : "Type your message..."}
                        autoComplete="off"
                        disabled={isInputDisabled()}
                    />
                    <Button type="submit" size="icon" disabled={isInputDisabled() || !input.trim()}>
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </form>
            </div>
        </div>
    );
};
