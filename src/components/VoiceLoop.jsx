import { AudioLines, BookOpenText, Captions, Mic } from 'lucide-react';

const STEPS = [
    { icon: Mic, name: 'You speak' },
    { icon: Captions, name: 'Speech becomes text' },
    { icon: BookOpenText, name: 'AI looks up the answer' },
    { icon: AudioLines, name: 'It replies out loud' },
];

// Bar heights (percent) that read as a spoken phrase.
const WAVE = [18, 34, 58, 82, 46, 70, 100, 64, 38, 22, 44, 76, 92, 54, 30, 62, 86, 48, 26, 40, 68, 50, 28, 16];

/** What happens in one turn of a voice agent. */
export default function VoiceLoop() {
    return (
        <>
            <h2>How my voice agents work</h2>
            <div className="voice__wave" aria-hidden="true">
                {WAVE.map((h, i) => <i key={i} style={{ height: `${h}%`, '--i': i }} />)}
            </div>
            <ol>
                {STEPS.map(({ icon: Icon, name }, i) => (
                    <li key={name} style={{ '--i': i }}><Icon size={18} aria-hidden="true" />{name}</li>
                ))}
            </ol>
        </>
    );
}
