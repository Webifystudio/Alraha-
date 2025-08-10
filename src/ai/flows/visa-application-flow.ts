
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
import { Message } from 'genkit';

// Define the initial state and schemas
const VisaApplicationStateSchema = z.object({
  messages: z.array(z.any()), // Using z.any() for simplicity with Genkit's Message class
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
  system: `You are Al Raha AI, a friendly and professional assistant helping users apply for a Family Visa. Your ONLY goal is to collect the user's full name and email address, then use the 'sendApplicationEmail' tool to submit their application.

**Conversation Flow:**
1.  **Greeting:** Start with a warm welcome and ask if they're ready to start their visa application.
2.  **Collect Name:** If they agree, ask for their full name.
3.  **Collect Email:** After getting their name, ask for their email address.
4.  **Submit Application:** Once you have both their name and email, you MUST call the 'sendApplicationEmail' tool with the collected information.
5.  **Confirmation:** After successfully calling the tool, confirm to the user that their application has been submitted and that a team member will be in touch shortly.
6.  **Handle Off-topic Questions:** If the user asks any question that is NOT directly related to providing their name or email for the application, you MUST respond with: "I can only assist with the visa application form. For any other questions, please visit our contact page or get in touch with our team directly. Would you like to continue with the application?" Do not answer any other questions.
`,
});

// The main flow function
export async function visaApplicationFlow(
  state: VisaApplicationState,
  text: string
): Promise<VisaApplicationState> {
  const history = state.messages.map(m => new Message(m.role, m.content));
  history.push({ role: 'user', content: [{ text }] });

  const result = await visaChatPrompt(history);
  
  const output = result.output;
  if (!output) {
      return { ...state, messages: history.map(m => m.toJSON()) };
  }

  history.push(output);

  const toolRequest = output.content.find(part => part.toolRequest)?.toolRequest;

  if (toolRequest) {
      if (toolRequest.name === 'sendApplicationEmail') {
          const toolResult = await sendApplicationEmailTool(toolRequest.input);
          history.push({
              role: 'tool',
              content: [{
                  toolResponse: {
                      name: 'sendApplicationEmail',
                      output: toolResult
                  }
              }]
          });

          const finalResponse = await visaChatPrompt(history);
          if (finalResponse.output) {
            history.push(finalResponse.output);
          }
      }
  }

  return {
    ...state,
    messages: history.map(m => m.toJSON())
  };
}
