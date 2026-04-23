import { normalizeKyrgyzForRuTTS } from './normalizeKyrgyzForRuTTS';

export async function generateKyrgyzSpeech(text: string): Promise<string> {
  const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
  const voiceId = 'EXAVITQu4vr4xnSDxMaL';

  const safeText = normalizeKyrgyzForRuTTS(text).normalize('NFC');

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: safeText,
        model_id: 'eleven_multilingual_v2',
      }),
    },
  );

  if (!response.ok) {
    throw new Error('Ошибка генерации аудио');
  }

  const audioBlob = await response.blob();
  return URL.createObjectURL(audioBlob);
}
