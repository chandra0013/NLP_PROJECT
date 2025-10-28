import { PageHeader } from "@/components/page-header";
import { mockDenoiseAudioPairs } from "@/lib/data";
import { DenoisePlayer } from "@/components/audio-playback/denoise-player";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Denoise Studio | AirScribe CVR Management",
};

export default function DenoiseStudioPage() {
  return (
    <>
      <PageHeader
        title="Denoise Studio"
        description="Process noisy audio files and listen to the clean output."
      />
      <Card>
        <CardHeader>
          <CardTitle>Audio Preprocessing</CardTitle>
          <CardDescription>
            For each noisy audio segment, click "Start Denoising" to simulate the AI-powered denoising process. The cleaned audio will play automatically.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DenoisePlayer audioPairs={mockDenoiseAudioPairs} />
        </CardContent>
      </Card>
    </>
  );
}
