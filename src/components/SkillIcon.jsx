import { BrainCircuit, ChartScatter, FileSearch, Sparkles, Code } from 'lucide-react';
import { skillIcons } from '../data/skillIcons';

const drawn = {
    'Machine Learning': BrainCircuit,
    'Data Science': ChartScatter,
    RAG: FileSearch,
    'Generative AI': Sparkles,
};

export default function SkillIcon({ name, size = 28 }) {
    if (skillIcons[name]) {
        return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={skillIcons[name]} /></svg>;
    }
    const Icon = drawn[name] ?? Code;
    return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}
