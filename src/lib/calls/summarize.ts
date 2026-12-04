import { GoogleGenerativeAI } from '@google/generative-ai';

const SUMMARY_PROMPT = [
  'You are a medical clinic receptionist assistant.',
  'Summarize the following call transcript concisely in Markdown with:',
  '- **Reason for Call** (1 sentence)',
  '- **Key Details** (bullet points of dates, symptoms, or requests)',
  '- **Outcome / Next Steps** (1 sentence)',
  'Keep it factual and under 120 words. Transcript:',
].join('\n');

function truncateText(text: string, maxLength: number): string {
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}

function extractSpeakerLines(lines: string[], prefixPattern: RegExp): string[] {
  return lines
    .filter((line) => prefixPattern.test(line))
    .map((line) => line.replace(prefixPattern, '').trim())
    .filter(Boolean);
}

function buildExtractiveSummary(transcript: string): string {
  const lines = transcript
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return 'No conversation content recorded.';
  }

  const callerLines = extractSpeakerLines(lines, /^(caller|patient):\s*/i);
  const agentLines = extractSpeakerLines(lines, /^(agent|ai):\s*/i);
  const firstCallerMsg = callerLines[0];
  const lastAgentMsg = agentLines[agentLines.length - 1];

  const bullets: string[] = [
    `**Conversation Length:** ${lines.length} message${lines.length === 1 ? '' : 's'} (${callerLines.length} caller, ${agentLines.length} agent)`,
  ];

  if (firstCallerMsg) {
    bullets.push(`**Caller Request:** ${truncateText(firstCallerMsg, 220)}`);
  }

  if (callerLines.length > 1) {
    const followUp = callerLines[callerLines.length - 1];
    if (followUp !== firstCallerMsg) {
      bullets.push(`**Latest Caller Note:** ${truncateText(followUp, 180)}`);
    }
  }

  if (lastAgentMsg) {
    bullets.push(`**Agent Response:** ${truncateText(lastAgentMsg, 220)}`);
  }

  return bullets.map((item) => `- ${item}`).join('\n');
}

/**
 * Generates a concise call summary from a transcript using Gemini when configured,
 * falling back to a deterministic extractive summary when no API key is present.
 */
export async function generateCallSummary(transcript: string): Promise<string> {
  const trimmed = transcript.trim();
  if (!trimmed) {
    return 'No conversation content recorded.';
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (apiKey) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
      const result = await model.generateContent(`${SUMMARY_PROMPT}\n\n${trimmed.slice(0, 12000)}`);
      const text = result.response.text().trim();
      if (text) {
        return text;
      }
    } catch {
      // Fall back to deterministic extractive summary if LLM request fails
    }
  }

  return buildExtractiveSummary(trimmed);
}
