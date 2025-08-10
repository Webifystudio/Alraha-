
'use server';
/**
 * @fileOverview Server actions for generating and creating service pages.
 *
 * - generateServicePage - A function that calls the AI flow to generate page content.
 * - createServicePageFile - A function that writes the generated content to a new file.
 * - GenerateServicePageInput - The input type for the page generation flow.
 */

import { generateServicePageFlow } from '@/ai/flows/generate-service-page-flow';
import type { GenerateServicePageInput } from '@/ai/flows/generate-service-page-flow';
import fs from 'fs/promises';
import path from 'path';

export type { GenerateServicePageInput };

export async function generateServicePage(input: GenerateServicePageInput): Promise<string> {
  const result = await generateServicePageFlow(input);
  return result.pageContent;
}

export async function createServicePageFile({ slug, content }: { slug: string; content: string }): Promise<void> {
  // Ensure the services directory exists
  const servicesDir = path.join(process.cwd(), 'src', 'app', 'services', slug);
  await fs.mkdir(servicesDir, { recursive: true });

  const filePath = path.join(servicesDir, 'page.tsx');
  await fs.writeFile(filePath, content);
}
