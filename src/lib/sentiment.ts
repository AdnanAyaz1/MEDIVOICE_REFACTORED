import { pipeline } from '@huggingface/transformers';

type SentimentPrediction = {
  label: string;
  score: number;
};

// Initialize once and reuse across requests
const classifierPromise = pipeline(
  'sentiment-analysis',
  'Xenova/distilbert-base-uncased-finetuned-sst-2-english'
);

export async function analyzeSentiment(text: string) {
  const classifier = await classifierPromise;
  const results = (await classifier(text)) as SentimentPrediction[];
  const prediction = results[0];

  return {
    label: prediction.label,
    confidence: prediction.score,
  };
}
