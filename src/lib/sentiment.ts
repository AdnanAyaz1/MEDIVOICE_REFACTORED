import { pipeline } from '@huggingface/transformers';

type SentimentPrediction = {
  label: string;
  score: number;
};

let classifierPromise: ReturnType<typeof pipeline<'sentiment-analysis'>> | null = null;

function getClassifier() {
  if (!classifierPromise) {
    classifierPromise = pipeline(
      'sentiment-analysis',
      'Xenova/distilbert-base-uncased-finetuned-sst-2-english'
    );
  }
  return classifierPromise;
}

export async function analyzeSentiment(text: string) {
  const classifier = await getClassifier();
  const results = (await classifier(text)) as unknown as SentimentPrediction[];
  const prediction = results[0];

  return {
    label: prediction.label,
    confidence: prediction.score,
  };
}
