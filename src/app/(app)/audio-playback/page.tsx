
import { PageHeader } from "@/components/page-header";
import { mockAudioFiles } from "@/lib/data";
import { AudioPlayer } from "@/components/audio-playback/audio-player";

export const metadata = {
  title: "Audio Playback | AirScribe CVR Management",
};

export default function AudioPlaybackPage() {
  return (
    <>
      <PageHeader
        title="Audio Playback"
        description="Listen to individual audio files and recordings."
      />
      <AudioPlayer audioFiles={mockAudioFiles} />
    </>
  );
}
