'use server';
/**
 * @fileOverview Server actions for the visa application AI chat.
 *
 * - visaApplicationFlow - The entry point for the AI chat flow.
 * - VisaApplicationState - The type for the chat's state.
 */

import { visaApplicationFlow } from '@/ai/flows/visa-application-flow';
import type { VisaApplicationState } from '@/ai/flows/visa-application-flow';

export type { VisaApplicationState };

export async function continueVisaApplication(
  state: VisaApplicationState,
  text: string
): Promise<VisaApplicationState> {
  return await visaApplicationFlow(state, text);
}
