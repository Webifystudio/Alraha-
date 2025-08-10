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

// Define the initial state and schemas
const VisaApplicationStateSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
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

// The main flow function
export async function visaApplicationFlow(
  state: VisaApplicationState,
  text: string
): Promise<VisaApplicationState> {
  const userMessage = { role: 'user' as const, content: text };
  const history = [...state.messages, userMessage];

  const { output } = await visaChatPrompt(history);

  const newMessages = output?.message ? [output.message] : [];

  return {
    ...state,
    messages: [...history, ...newMessages],
    // Note: A more robust implementation would update userName, userEmail, and status
    // based on the conversation, but this simple version relies on the prompt and tool.
  };
}
