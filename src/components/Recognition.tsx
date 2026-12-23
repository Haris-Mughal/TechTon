import React from "react";
import { Trophy, Tv, Rocket, Code } from "lucide-react";

const milestones = [
    {
        icon: <Trophy className="w-7 h-7 text-space-lavender" />,
        title: "2nd Place Global Hackathon Winner",
        detail: "Team TechTon — out of ~9,000 participants on lablab.ai",
    },
    {
        icon: <Tv className="w-7 h-7 text-space-cyan" />,
        title: "Featured on PTV",
        detail: "National television coverage on Pakistan Television",
    },
    {
        icon: <Rocket className="w-7 h-7 text-space-pink" />,
        title: "Co-Lead & Head Judge",
        detail: "NASA Space Apps Challenge Faisalabad 2026 — 537 participants, 120 teams",
    },
    {
        icon: <Code className="w-7 h-7 text-space-blue" />,
        title: "Global Competitive Programming",
        detail: "Harvard CS50x Puzzle Day Winner, MIT Winter Contest #94, UC Berkeley CALICO Global Top 200",
    },
];

const Recognition: React.FC = () => {
    return (
        <section id="recognition" className="py-20 relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-orbitron mb-4 text-white">
                        Recognition{" "}
                        <span className="text-space-purple">&amp; Media</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-space-purple to-space-blue mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {milestones.map((item) => (
                        <div
                            key={item.title}
                            className="bg-white/5 p-6 rounded-lg border border-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-space-purple/20 hover:border-space-purple/30"
                        >
                            <div className="mb-4 p-3 rounded-full bg-white/5 inline-block">
                                {item.icon}
                            </div>
                            <h3 className="text-lg font-semibold mb-2 text-white font-orbitron leading-snug">
                                {item.title}
                            </h3>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {item.detail}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Recognition;
