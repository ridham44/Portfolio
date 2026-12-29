import { useEffect, useState } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/resumeData';
import { useTheme } from '../context/useTheme';

const USER = 'ridham44';
const calendarTheme = {
    light: ['#e7e7e3', '#bcbcb7', '#888884', '#4c4c4a', '#111111'],
    dark: ['#1f1f21', '#48484b', '#7b7b7e', '#b5b5b5', '#f2f2f0'],
};

const getJson = async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
    return res.json();
};

const topLanguages = (repos) => {
    const counts = {};
    repos.forEach((r) => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    return Object.entries(counts)
        .map(([name, n]) => ({ name, percent: Math.round((n / total) * 100) }))
        .sort((a, b) => b.percent - a.percent)
        .slice(0, 5);
};

export default function GithubSection() {
    const { theme } = useTheme();
    const [repos, setRepos] = useState([]);
    const [commits, setCommits] = useState(0);

    useEffect(() => {
        let active = true;
        // GitHub limits anonymous requests, so each figure is simply left out if its call fails.
        getJson(`https://api.github.com/users/${USER}/repos?per_page=100`)
            .then((data) => active && setRepos(data))
            .catch((e) => console.warn('GitHub repos unavailable:', e.message));
        getJson(`https://api.github.com/search/commits?q=author:${USER}&per_page=1`)
            .then((data) => active && setCommits(data.total_count || 0))
            .catch((e) => console.warn('GitHub commits unavailable:', e.message));
        return () => { active = false; };
    }, []);

    const languages = topLanguages(repos);
    const stars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
    const figures = [[repos.length, 'repositories'], [commits, 'commits'], [stars, 'stars']].filter(([n]) => n > 0);

    return (
        <section className="section github">
            <div className="section__head">
                <h2>GitHub activity</h2>
                <a className="text-link" href={personalInfo.github} target="_blank" rel="noopener noreferrer">View my profile <ArrowUpRight size={16} /></a>
            </div>
            <div className="sheet github__calendar">
                <GitHubCalendar username={USER} colorScheme={theme} theme={calendarTheme} />
            </div>
            {repos.length > 0 && (
                <div className="github__row">
                    <ul className="figures">{figures.map(([n, label]) => <li key={label}><strong>{n}</strong> {label}</li>)}</ul>
                    <ul className="langs" aria-label="Most used languages by repository">
                        {languages.map((l) => (
                            <li key={l.name}><span>{l.name}</span><i style={{ '--w': `${l.percent}%` }} /><span>{l.percent}%</span></li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    );
}
