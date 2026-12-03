import { dedent, inference, initializeLogger, voice } from '@livekit/agents';
import dotenv from 'dotenv';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createAgent } from './agent.ts';

dotenv.config({ path: '.env.local' });

initializeLogger({ pretty: true, level: 'warn' });

describe('appointment availability agent', () => {
  let session: voice.AgentSession;
  let judgeLlm: inference.LLM;

  beforeEach(async () => {
    judgeLlm = new inference.LLM({ model: 'openai/gpt-4.1-mini' });
    session = new voice.AgentSession();
    await session.start({
      agent: createAgent(process.env.CLINIC_ID ?? 'cmwtgkzfz0000v76kkkl2xqc6'),
    });
  });

  afterEach(async () => {
    await session?.close();
    await judgeLlm?.aclose();
  });

  it('asks for exact date when user says "today"', { timeout: 30000 }, async () => {
    const result = await session
      .run({ userInput: 'What available slots do you have for today?' })
      .wait();

    console.log('[TEST today] events:', JSON.stringify(result.events, null, 2));

    await result.expect
      .nextEvent()
      .isMessage({ role: 'assistant' })
      .judge(judgeLlm, {
        intent: dedent`
          Asks the user to provide an exact calendar date (day, month, and year)
          before checking availability, without giving any slot availability.
        `,
      });

    result.expect.noMoreEvents();
  });

  it('asks for exact date when user says "next Monday"', { timeout: 30000 }, async () => {
    const result = await session
      .run({ userInput: 'What available slots do you have for next Monday?' })
      .wait();

    console.log('[TEST next Monday] events:', JSON.stringify(result.events, null, 2));

    await result.expect
      .nextEvent()
      .isMessage({ role: 'assistant' })
      .judge(judgeLlm, {
        intent: dedent`
          Asks the user to provide an exact calendar date (day, month, and year)
          before checking availability, without giving any slot availability.
        `,
      });

    result.expect.noMoreEvents();
  });

  it('calls getAppointments and returns slots for an exact date', { timeout: 45000 }, async () => {
    const result = await session
      .run({ userInput: 'Please check available slots for December 16, 2026.' })
      .wait();

    console.log('[TEST 2026-12-16] events:', JSON.stringify(result.events, null, 2));

    const fnCall = result.expect.nextEvent().isFunctionCall({
      name: 'getAppointments',
      args: { date: '2026-12-16' },
    });
    expect(fnCall).toBeDefined();

    result.expect.nextEvent().isFunctionCallOutput();

    await result.expect
      .nextEvent()
      .isMessage({ role: 'assistant' })
      .judge(judgeLlm, {
        intent: dedent`
          Shares available appointment time slots for December 16, 2026 in natural plain text
          without revealing any other patient names or phone numbers.
        `,
      });

    result.expect.noMoreEvents();
  });
});
