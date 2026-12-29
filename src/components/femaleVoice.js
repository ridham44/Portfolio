// Browsers don't say whether a voice is female, so these are the known names, best first:
// Indian English, then natural-sounding voices, then the standard ones on Windows, Apple and Chrome.
const FEMALE = [
    'Neerja', 'Heera', 'Veena', 'Isha', 'Sonia', 'Libby', 'Aria', 'Jenny', 'Ava', 'Emma', 'Michelle',
    'Samantha', 'Google UK English Female', 'Google US English', 'Zira', 'Hazel', 'Susan', 'Serena',
    'Allison', 'Karen', 'Moira', 'Tessa', 'Fiona', 'Kate', 'Victoria', 'Natasha', 'Clara', 'Catherine', 'Linda',
].map((name) => new RegExp(`\\b${name}\\b`, 'i'));

/** The best female English voice in the list, or undefined when none is recognised. */
export default function femaleVoice(voices) {
    const english = voices.filter((v) => /^en\b/i.test(v.lang.replace('_', '-')));
    for (const name of FEMALE) {
        const match = english.find((v) => name.test(v.name));
        if (match) return match;
    }
    return english.find((v) => /\bfemale\b/i.test(v.name));
}
