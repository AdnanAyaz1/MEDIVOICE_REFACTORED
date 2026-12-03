import { ServerOptions, cli, defineAgent, inference, voice } from '@livekit/agents';
import { EnhancerModel, audioEnhancement } from '@livekit/plugins-ai-coustics';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { createAgent } from './agent.ts';

// ============================================================
// 1. ENVIRONMENT CONFIGURATION
// ============================================================

// Load credentials from .env.local
dotenv.config({ path: '.env.local' });

// ============================================================
// 2. DEFINE LIVEKIT AGENT
// ============================================================

export default defineAgent({
  entry: async (ctx) => {
    // ========================================================
    // 3. VOICE SESSION CONFIGURATION
    // ========================================================

    const session = new voice.AgentSession({
      // ------------------------------------------------------
      // A. SPEECH TO TEXT (STT)
      // ------------------------------------------------------
      // Converts the user's audio into text.
      // AssemblyAI is responsible for recognizing what the
      // user says.

      stt: new inference.STT({
        model: 'assemblyai/universal-3-6-pro',
      }),

      // ------------------------------------------------------
      // B. KEYTERM DETECTION
      // ------------------------------------------------------
      // Helps STT recognize distinctive words and names.
      //
      // Static keyterms:
      // Add known vocabulary here when needed.
      //
      // Dynamic detection:
      // LiveKit can extract distinctive terms from the
      // conversation and apply confirmed terms to STT.
      //
      // IMPORTANT:
      // Keyterms improve transcription. They do not perform
      // database matching or expand shortened doctor names.
      //
      // Example:
      // "Dr. Zubair" will NOT reliably become
      // "Dr. Muhammad Zubair" just because the full name
      // exists in your database.

      keytermsOptions: {
        keytermDetection: {
          enabled: true,
        },
      },

      // ------------------------------------------------------
      // C. TEXT TO SPEECH (TTS)
      // ------------------------------------------------------
      // Converts the AI's generated text into spoken audio.
      //
      // model = Speech generation model
      // voice = Selected voice ID

      tts: new inference.TTS({
        model: 'fishaudio/s2.1-pro',
        voice: 'fa4c9eb3dccc4806b382b40d61c6b10a',
      }),

      // ------------------------------------------------------
      // D. CONVERSATION / TURN HANDLING
      // ------------------------------------------------------

      turnHandling: {
        // Detects when the user has finished speaking.
        turnDetection: new inference.TurnDetector(),

        // Adaptive interruption:
        // Distinguishes meaningful interruptions from
        // short acknowledgments such as "hmm" or "right".
        //
        // Uncomment when you want to experiment with it.
        //
        // interruption: {
        //   mode: 'adaptive',
        // },

        // Allows the LLM to begin generating a possible
        // response while waiting for end-of-turn detection.
        preemptiveGeneration: {
          enabled: true,
        },
      },

      // ------------------------------------------------------
      // E. EXPRESSIVE SPEECH
      // ------------------------------------------------------
      // Allows the LLM to use supported TTS markup for
      // emotion, pacing and non-verbal delivery.

      expressive: true,
    });

    // ========================================================
    // 4. START THE VOICE SESSION
    // ========================================================

    let clinicId: string | undefined;
    if (ctx.job.metadata) {
      try {
        const meta = JSON.parse(ctx.job.metadata) as { clinicId?: string; clinic_id?: string };
        clinicId = meta.clinicId ?? meta.clinic_id;
      } catch {
        // Ignore non-JSON job metadata and fall back to CLINIC_ID env var
      }
    }

    await session.start({
      // Your actual AI agent:
      // Instructions, LLM and agent behavior are defined
      // inside agent.ts.

      agent: createAgent(clinicId),

      // LiveKit room in which this agent will communicate.

      room: ctx.room,

      // ------------------------------------------------------
      // AUDIO INPUT CONFIGURATION
      // ------------------------------------------------------

      inputOptions: {
        // Removes background noise from incoming audio.
        noiseCancellation: audioEnhancement({
          model: EnhancerModel.QuailVfS,
        }),
      },
    });

    // ========================================================
    // 5. CONNECT TO THE LIVEKIT ROOM
    // ========================================================

    await ctx.connect();

    // ========================================================
    // 6. INITIAL GREETING
    // ========================================================

    // Ask the LLM to generate the first response instead
    // of waiting for the user to speak first.

    session.generateReply({
      instructions: 'Enthusiastically greet the user and offer to help.',
    });
  },
});

// ============================================================
// 7. START THE LIVEKIT AGENT SERVER
// ============================================================

cli.runApp(
  new ServerOptions({
    agent: fileURLToPath(import.meta.url),
    agentName: process.env.LIVEKIT_AGENT_NAME || '',
  }),
);
