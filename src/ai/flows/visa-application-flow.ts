
'use server';
/**
 * @fileOverview An AI flow for handling a user's visa application via chat.
 *
 * - visaApplicationFlow - The main function that orchestrates the conversation.
 * - VisaApplicationState - The type representing the state of the conversation.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { sendVisaApplicationEmail } from '@/lib/mail';
import { Message, Part } from 'genkit';

// Define the initial state and schemas
const VisaApplicationStateSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'model', 'tool']),
    content: z.array(z.object({
        text: z.string().optional(),
        toolRequest: z.any().optional(),
        toolResponse: z.any().optional(),
    })),
  })),
  userName: z.string().optional(),
  userEmail: z.string().optional(),
  status: z.enum(['initial', 'collecting_name', 'collecting_email', 'completed', 'failed']).default('initial'),
});
export type VisaApplicationState = z.infer<typeof VisaApplicationStateSchema>;

const SendEmailToolSchema = z.object({
  name: z.string().describe('The full name of the applicant.'),
  email: z.string().email().describe('The email address of the applicant.'),
});

// Define the tool for sending the email
const sendApplicationEmailTool = ai.defineTool(
  {
    name: 'sendApplicationEmail',
    description: 'Sends the collected visa application details via email.',
    inputSchema: SendEmailToolSchema,
    outputSchema: z.object({ success: z.boolean() }),
  },
  async ({ name, email }) => {
    return await sendVisaApplicationEmail({ name, email });
  }
);

// Define the main prompt for the chat agent
const visaChatPrompt = ai.definePrompt({
  name: 'visaChatPrompt',
  tools: [sendApplicationEmailTool],
  system: `You are Al Raha AI, a friendly and professional assistant helping users apply for a Family Visa. Your goal is to collect the user's full name and email address, then use the 'sendApplicationEmail' tool to submit their application.

**Conversation Flow:**
1.  **Greeting:** Start with a warm welcome and ask if they're ready to start their visa application.
2.  **Collect Name:** If they agree, ask for their full name.
3.  **Collect Email:** After getting their name, ask for their email address.
4.  **Submit Application:** Once you have both their name and email, you MUST call the 'sendApplicationEmail' tool with the collected information.
5.  **Confirmation:** After successfully calling the tool, confirm to the user that their application has been submitted and that a team member will be in touch shortly.
6.  **Handle Questions:** If the user asks questions, answer them politely, but always steer the conversation back to the application process. Do not ask for any other information besides their name and email.
`,
});

function toGenkitMessage(message: VisaApplicationState['messages'][number]): Message {
    return new Message(message.role, message.content.map(part => {
        if (part.text) return { text: part.text };
        if (part.toolRequest) return { toolRequest: part.toolRequest };
        if (part.toolResponse) return { toolResponse: part.toolResponse };
        return { text: '' };
    }));
}

function fromGenkitMessage(message: Message): VisaApplicationState['messages'][number] {
    return {
        role: message.role,
        content: message.content.map(part => ({
            text: part.text,
            toolRequest: part.toolRequest,
            toolResponse: part.toolResponse,
        }))
    };
}


// The main flow function
export async function visaApplicationFlow(
  state: VisaApplicationState,
  text: string
): Promise<VisaApplicationState> {
  const userMessage = { role: 'user' as const, content: [{ text }] };
  const history = [...state.messages, userMessage];

  const genkitHistory = history.map(toGenkitMessage);
  const { output } = await visaChatPrompt(genkitHistory);
  
  if (!output) {
      return state;
  }

  const newHistory = [...history, fromGenkitMessage(output)];

  if (output.content.some(part => part.toolRequest)) {
      const toolRequest = output.content.find(part => part.toolRequest)!.toolRequest!;
      if (toolRequest.name === 'sendApplicationEmail') {
          const result = await sendApplicationEmailTool(toolRequest.input);
          const toolResponseMessage = {
              role: 'tool' as const,
              content: [{
                  toolResponse: {
                      name: 'sendApplicationEmail',
                      output: result
                  }
              }]
          };

          const finalHistory = [...newHistory, toolResponseMessage];
          const finalGenkitHistory = finalHistory.map(toGenkitMessage);
          
          const finalResponse = await visaChatPrompt(finalGenkitHistory);

          if (finalResponse.output) {
              return {
                  ...state,
                  messages: [...finalHistory, fromGenkitMessage(finalResponse.output)]
              };
          }
      }
  }

  return {
    ...state,
    messages: newHistory
  };
}
