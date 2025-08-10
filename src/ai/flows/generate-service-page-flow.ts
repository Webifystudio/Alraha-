
'use server';
/**
 * @fileOverview An AI flow for generating the content of a service page.
 *
 * - generateServicePageFlow - A function that handles the page generation process.
 * - GenerateServicePageInput - The input type for the generateServicePageFlow function.
 * - GenerateServicePageOutput - The return type for the generateServicePageFlow function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateServicePageInputSchema = z.object({
  serviceTitle: z.string().describe('The title of the service this page is for.'),
  serviceDescription: z.string().describe('The short description of the service.'),
  pageTitle: z.string().describe('The desired title for the new page.'),
  pageDescription: z.string().describe('A brief description of what the page should be about.'),
  imageUrl: z.string().optional().describe('An optional image URL to include in the hero section.'),
  pageSlug: z.string().describe('The URL slug for the new page.'),
});
export type GenerateServicePageInput = z.infer<typeof GenerateServicePageInputSchema>;

const GenerateServicePageOutputSchema = z.object({
  pageContent: z.string().describe('The full TSX content for the Next.js page component.'),
});
export type GenerateServicePageOutput = z.infer<typeof GenerateServicePageOutputSchema>;

const prompt = ai.definePrompt({
  name: 'generateServicePagePrompt',
  input: { schema: GenerateServicePageInputSchema },
  output: { schema: GenerateServicePageOutputSchema },
  prompt: `You are an expert web developer and content creator. Your task is to generate the complete TSX code for a Next.js page component for a company called "Al Raha".

The page should be a detailed, responsive landing page for a specific service.

**Instructions:**
1.  Use the provided inputs to create a rich and informative page.
2.  The page must be fully responsive and visually appealing on all devices (mobile, tablet, desktop). Use TailwindCSS for styling and shadcn/ui components where appropriate. Utilize responsive prefixes like 'md:' or 'lg:' for grid layouts, font sizes, and spacing.
3.  The generated code must be a single, self-contained TSX file. It must not contain any comments.
4.  Include a header with a "Back to Home" button.
5.  Create a hero section with the page title and description. Conditionally render the image: if an image URL is provided, display it; otherwise, do not include an image element or a placeholder.
6.  Generate at least 3-4 sections describing the service in detail. Use the service title and description as a starting point. These sections could include "Key Features", "Why Choose Us?", "Our Process", etc. Be creative and generate compelling marketing copy.
7.  Include a "Contact Us" button at the end that links to the main contact section of the homepage ('/#contact').
8.  Ensure all components are imported correctly from '@/components/ui/...', 'lucide-react', 'next/link', and 'next/image'.
9.  The root element should have a dark mode compatible background color.

**Input Data:**
- Service Title: {{{serviceTitle}}}
- Service Description: {{{serviceDescription}}}
- Page Title: {{{pageTitle}}}
- Page Description: {{{pageDescription}}}
- Image URL: {{{imageUrl}}}
- Page Slug: {{{pageSlug}}}

Generate the TSX code for the page component now.
`,
});

export const generateServicePageFlow = ai.defineFlow(
  {
    name: 'generateServicePageFlow',
    inputSchema: GenerateServicePageInputSchema,
    outputSchema: GenerateServicePageOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
