import { ServerOptions, cli, defineAgent, inference, voice } from '@livekit/agents';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { createClinicAgent } from './agent.ts';

dotenv.config({ path: '.env.local' });

interface JobMetadata {
  clinicId?: string;
  patientName?: string;
}

export default defineAgent({
  entry: async (ctx) => {
    const meta: JobMetadata = ctx.job.metadata ? JSON.parse(ctx.job.metadata) : {};
    const clinicId = (meta.clinicId ?? '').trim();
    const patientName = (meta.patientName ?? 'Guest').trim();
    console.log(`Starting session for clinicId=${clinicId} patientName=${patientName}`);

    const session = new voice.AgentSession({
      stt: new inference.STT({ model: 'deepgram/nova-3', language: 'en' }),
      llm: new inference.LLM({ model: 'google/gemma-4-31b-it' }),
      tts: new inference.TTS({
        model: 'cartesia/sonic-3.5',
        voice: 'a167e0f3-df7e-4d52-a9c3-f949145efdab',
        language: 'en',
      }),
      turnHandling: {
        turnDetection: new inference.TurnDetector(),
        preemptiveGeneration: { enabled: true },
      },
    });

    await session.start({
      agent: createClinicAgent(clinicId),
      room: ctx.room,
    });

    await ctx.connect();

    session.say(
      'Hello! Thank you for calling the clinic. This is Aria, how can I help you today?',
      { allowInterruptions: true },
    );
  },
});

cli.runApp(
  new ServerOptions({
    agent: fileURLToPath(import.meta.url),
    agentName: 'medivoice-receptionist',
  }),
);
