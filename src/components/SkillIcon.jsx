import { BrainCircuit, ChartScatter, FileSearch, Sparkles, Code } from 'lucide-react';
import { skillIcons } from '../data/skillIcons';
import { brandColors } from '../data/brandColors';

const drawn = {
    'Machine Learning': BrainCircuit,
    'Data Science': ChartScatter,
    RAG: FileSearch,
    'Generative AI': Sparkles,
};

/** Black at rest; takes on its brand colour when the list item around it is hovered. */
export default function SkillIcon({ name, size = 28 }) {
    const look = { className: 'skill-icon', style: { '--brand': brandColors[name] }, 'aria-hidden': true };
    if (skillIcons[name]) {
        return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...look}><path d={skillIcons[name]} /></svg>;
    }
    const Icon = drawn[name] ?? Code;
    return <Icon size={size} strokeWidth={1.6} {...look} />;
}
