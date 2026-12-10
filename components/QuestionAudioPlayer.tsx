import type { QuestionAudio } from "@/data/days/days";

interface QuestionAudioPlayerProps {
    audio: QuestionAudio;
}

export default function QuestionAudioPlayer({
                                                audio,
                                            }: QuestionAudioPlayerProps) {
    const basePath = "/~phungj/daily-orbs"

    return (
        <audio
            controls
            preload="none"
            aria-label={audio.alt ?? "Audio clip"}
            className="w-full max-w-sm"
        >
            <source src={`${basePath}${audio.src}`} />
            Your browser does not support audio playback.
        </audio>
    );
}