import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, AudioLines, BookOpenText, Captions, Mic, Square, Volume2 } from 'lucide-react';
import femaleVoice from './femaleVoice';

const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition;
const canSpeak = 'speechSynthesis' in window;

const STEPS = [
    { icon: Mic, name: 'You speak', stage: 'listening' },
    { icon: Captions, name: 'Speech to text', stage: 'hearing' },
    { icon: BookOpenText, name: 'AI looks it up', stage: 'thinking' },
    { icon: AudioLines, name: 'It replies', stage: 'speaking' },
];

const SUGGESTIONS = ['What does Ridham do now?', 'Voice AI projects?', 'Main tech stack?'];

// Bar heights (percent) that read as a spoken phrase.
const WAVE = [18, 34, 58, 82, 46, 70, 100, 64, 38, 22, 44, 76, 92, 54, 30, 62, 86, 48, 26, 40, 68, 50, 28, 16];

const ERRORS = {
    limit: 'The assistant has reached its free limit for now. You can still',
    unavailable: 'The assistant isn’t available right now. You can still',
};
const MIC_ERRORS = {
    'not-allowed': 'The microphone is blocked. Allow it in your browser, or type your question.',
    'service-not-allowed': 'The microphone is blocked. Allow it in your browser, or type your question.',
    'audio-capture': 'No microphone was found. You can type your question instead.',
    'no-speech': 'I didn’t hear anything. Tap the microphone to try again.',
};

/** Visitors ask about me by voice or text. Answers come from netlify/functions/ask.js. */
export default function AskMe() {
    const [stage, setStage] = useState('idle');
    const [messages, setMessages] = useState([]);
    const [draft, setDraft] = useState('');
    const [problem, setProblem] = useState(null);
    const log = useRef(null);
    const recognition = useRef(null);
    const request = useRef(null);
    const speech = useRef(0);

    // Chrome loads its voices in the background, so ask early to have them ready for the first answer.
    useEffect(() => { if (canSpeak) window.speechSynthesis.getVoices(); }, []);

    useEffect(() => () => {
        recognition.current?.abort();
        request.current?.abort();
        speech.current += 1;
        if (canSpeak) window.speechSynthesis.cancel();
    }, []);

    useEffect(() => {
        // Keeps the latest question at the top, so long answers are read from their start.
        const box = log.current;
        const latest = [...box.querySelectorAll('.voice__msg--user')].at(-1);
        if (latest) box.scrollTo({ top: latest.offsetTop - box.offsetTop - 8, behavior: 'smooth' });
    }, [messages, stage, problem]);

    const hush = () => {
        speech.current += 1; // Makes callbacks from the cancelled speech do nothing.
        if (canSpeak) window.speechSynthesis.cancel();
    };

    const speak = (text) => {
        if (!canSpeak) return setStage('idle');
        hush();
        const run = speech.current;
        const voice = femaleVoice(window.speechSynthesis.getVoices());
        // One sentence at a time: Chrome cuts off long passages.
        const sentences = text.match(/.+?(?:[.!?](?=\s|$)|$)/g) ?? [text];
        setStage('speaking');
        sentences.forEach((sentence, i) => {
            const utterance = new SpeechSynthesisUtterance(sentence.trim());
            utterance.lang = voice?.lang ?? 'en-IN';
            if (voice) utterance.voice = voice;
            else utterance.pitch = 1.3; // Unknown device voice: a higher pitch is the closest we can get.
            const finish = () => { if (run === speech.current) setStage('idle'); };
            utterance.onerror = finish;
            if (i === sentences.length - 1) utterance.onend = finish;
            window.speechSynthesis.speak(utterance);
        });
    };

    const ask = async (text, aloud = false, past = messages) => {
        const question = text.trim();
        if (!question) return setStage('idle');
        hush();
        setDraft('');
        setProblem(null);
        setMessages([...past, { role: 'user', content: question }]);
        setStage('thinking');
        const controller = new AbortController();
        request.current = controller;
        try {
            const response = await fetch('/api/ask', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question, history: past.slice(-4) }),
                signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]),
            });
            if (!response.ok) throw new Error(response.status === 429 ? 'limit' : 'unavailable');
            const { answer } = await response.json();
            setMessages((all) => [...all, { role: 'assistant', content: answer }]);
            if (aloud) speak(answer);
            else setStage('idle');
        } catch (error) {
            if (controller.signal.aborted) return;
            setProblem({ text: ERRORS[error.message] ?? ERRORS.unavailable, retry: () => ask(question, aloud, past) });
            setStage('idle');
        }
    };

    const listen = () => {
        hush();
        setProblem(null);
        setDraft('');
        const mic = new Recognition();
        let heard = '';
        let failed = false;
        mic.lang = 'en-IN';
        mic.interimResults = true;
        mic.onresult = (event) => {
            heard = Array.from(event.results, (r) => r[0].transcript).join('').slice(0, 300);
            setDraft(heard);
            setStage('hearing');
        };
        mic.onerror = ({ error }) => {
            failed = true;
            if (error !== 'aborted') setProblem({ text: MIC_ERRORS[error] ?? 'Voice input isn’t working here. You can type your question instead.' });
        };
        mic.onend = () => {
            if (recognition.current !== mic) return;
            recognition.current = null;
            if (failed || !heard) setStage('idle');
            else ask(heard, true);
        };
        recognition.current = mic;
        setStage('listening');
        mic.start();
    };

    const listening = stage === 'listening' || stage === 'hearing';
    const thinking = stage === 'thinking';

    return (
        <>
            <h2>Ask my AI about me</h2>
            <div className={`voice__wave ${stage === 'speaking' ? 'is-speaking' : listening ? 'is-listening' : ''}`} aria-hidden="true">
                {WAVE.map((h, i) => <i key={i} style={{ height: `${h}%`, '--i': i }} />)}
            </div>
            <ol className="voice__steps">
                {STEPS.map(({ icon: Icon, name, stage: when }) => (
                    <li key={name} className={stage === when ? 'is-on' : ''}><Icon size={16} aria-hidden="true" />{name}</li>
                ))}
            </ol>

            <div ref={log} className="voice__log" role="log" aria-label="Conversation" tabIndex={messages.length ? 0 : undefined}>
                {messages.length === 0 ? (
                    <div className="voice__ideas">
                        {SUGGESTIONS.map((s) => <button key={s} type="button" disabled={stage !== 'idle'} onClick={() => ask(s)}>{s}</button>)}
                    </div>
                ) : messages.map((m, i) => (
                    <div key={i} className={`voice__msg voice__msg--${m.role}`}>
                        <p>{m.content}</p>
                        {m.role === 'assistant' && canSpeak && !listening && !thinking && (
                            <button type="button" aria-label="Read this answer aloud" onClick={() => speak(m.content)}><Volume2 size={16} /></button>
                        )}
                    </div>
                ))}
                {thinking && <p className="voice__msg voice__dots" aria-label="Looking up the answer"><i /><i /><i /></p>}
                {problem && (
                    <p className="voice__problem" role="alert">
                        {problem.text}
                        {problem.retry && <> <Link to="/contact">send me a message</Link>. <button type="button" onClick={problem.retry}>Try again</button></>}
                    </p>
                )}
            </div>

            <form className="voice__form" onSubmit={(e) => { e.preventDefault(); ask(draft); }}>
                <input
                    type="text" maxLength={300} value={draft} readOnly={listening} onChange={(e) => setDraft(e.target.value)}
                    aria-label="Your question" placeholder={listening ? 'Listening…' : 'Ask a question'} autoComplete="off"
                />
                {stage === 'speaking' ? (
                    <button type="button" aria-label="Stop speaking" onClick={() => { hush(); setStage('idle'); }}><Square size={16} /></button>
                ) : Recognition && (
                    <button type="button" className={listening ? 'is-on' : ''} disabled={thinking} aria-label={listening ? 'Stop listening' : 'Ask by voice'} onClick={() => (listening ? recognition.current?.stop() : listen())}>
                        {listening ? <Square size={16} /> : <Mic size={18} />}
                    </button>
                )}
                <button type="submit" className="voice__send" disabled={thinking || listening || !draft.trim()} aria-label="Send question"><ArrowUp size={18} /></button>
            </form>
            <p className="voice__note">AI can make mistakes. Questions go to Groq; voice uses your browser’s speech service.</p>
        </>
    );
}
