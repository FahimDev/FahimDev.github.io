import { SOCIAL_LINKS } from "@/constants/social-links";

import Skillset from "./Skillset";
import { KEYWORDS } from "@/constants/keywords";


export default function MoreAboutMe() {
    return (
        <div className="grid lg:grid-cols-2 gap-5">
            <div>
                <h2 className="text-2xl mb-4">About Me</h2>
                <p className="text-base font-light">
                    Senior Software Engineer at Brain Station 23 PLC, an international software services firm serving clients in more than 30 countries.
                    Across nearly six years of full-time engineering, I have pursued one research agenda since 2022:{" "}
                    <b className="text-cyan-500">making events trustworthy as more parties depend on them</b>. Each study widened who relies on an event:
                </p>
                <ul className="my-4 flex flex-col gap-3 border-l border-cyan-500 pl-4 text-base font-light">
                    <li>
                        <b className="text-cyan-500">2022</b> <b>Machine events.</b> In agricultural IoT, a sensor reading triggers an automated adjustment to growing conditions.
                        <span className="block text-sm italic opacity-70">First author, ACM ICCA 2022</span>
                    </li>
                    <li>
                        <b className="text-cyan-500">2023</b> <b>Institutional events.</b> I took the question across institutional boundaries: how healthcare providers and government agencies can exchange records under shared policies. I initiated this Bangladesh–Norway collaboration, supported by Research Council of Norway grant 308909 and recorded in Norway’s <span className="text-yellow-400 font-bold">National Research Archive</span> (<a href="https://nva.sikt.no/registration/0198cc567ba6-4ea10d58-faed-47f1-bac3-62b36f006afb" target="_blank" rel="noreferrer" className="text-cyan-500 hover:underline">NVA</a>).
                        <span className="block text-sm italic opacity-70">First author, IEEE Access</span>
                    </li>
                    <li>
                        <b className="text-cyan-500">2024</b> <b>Value-bearing events.</b> Digital marketplaces where events carry value and commission is shared among stakeholders.
                        <span className="block text-sm italic opacity-70">Co-author, IEEE ICBC 2024 workshop</span>
                    </li>
                    <li>
                        <b className="text-cyan-500">2026</b> <b>Shared events across organizations.</b> How independent organizations coordinate around shared, auditable events.
                        <span className="block text-sm italic opacity-70">Co-author, WETSEB 2026, co-located with ICSE</span>
                    </li>
                    <li>
                        <b className="text-cyan-500">2026</b> <b>Contested events.</b> In <a href="https://doi.org/10.3390/fi18120689" target="_blank" rel="noreferrer" className="text-cyan-500 hover:underline">DORI</a>, what happens when sources disagree about an event that downstream services may already have acted on. Funded by Forsvaret (<span className="text-yellow-400 font-bold">Norwegian Armed Forces</span>).
                        <span className="block text-sm italic opacity-70">First author, Future Internet 18(12), 2026</span>
                    </li>
                    <li>
                        <b className="text-cyan-500">2026</b> <b>Trust without disclosure.</b> Extending into applied cryptography: a <a href="https://eprint.iacr.org/2026/2714" target="_blank" rel="noreferrer" className="text-cyan-500 hover:underline">zero-knowledge membership-proof preprint</a> asks how a system can verify roster membership without revealing a member’s secret.
                        <span className="block text-sm italic opacity-70">Co-author, IACR Cryptology ePrint 2026/2714</span>
                    </li>
                    <li>
                        <b className="text-cyan-500">Next</b> <b>Events across infrastructures.</b> Geo-distributed systems and a unified protocol that lets blockchains, cloud brokers and on-premises brokers interoperate.
                    </li>
                </ul>
                <p className="text-base font-light">
                    Alongside this agenda, I led team FinCube to a category win at the AWS Global Vibe AI Coding Hackathon 2025 and represented Bangladesh at the{" "}
                    <a href="https://ibcol.org/" target="_blank" rel="noreferrer" className="text-cyan-500 hover:underline">International Blockchain Olympiad (IBCOL)</a> 2021 after national selection.
                </p>
                <hr className="border border-white my-7" />
                <h2 className="text-2xl mb-4">Top Expertise</h2>
                <p className="text-base font-light mb-4">
                Blockend Engineer with a primary focus on decentralized software and distributed systems. Additionally, a growing tokenomist and stablecoin expert, 
                consulting and managing the development of these dApps.
                    📁:{" "}
                    <a download href="/resume.pdf" className="text-cyan-600 font-bold hover:underline" target="_blank">
                        Download Resume
                    </a>.
                </p>
                <div className="flex flex-wrap gap-2 text-sm font-bold">
                    {KEYWORDS.map((keyword, index) => (
                        <div
                            className="bg-background px-3 py-1 rounded-full border"
                            key={index}
                        >
                            {" "}
                            {keyword}{" "}
                        </div>
                    ))}
                </div>
                <div className="my-7">
                    <Skillset />
                </div>
            </div>
            <div className="flex flex-col gap-5 justify-center items-center">
                <h3 className="text-2xl">Find me on</h3>
                <div className="flex gap-3">
                    {Object.keys(SOCIAL_LINKS).map((key, index) => (
                        <div key={index} className="bg-white p-1 rounded-xl">
                            <a
                                href={SOCIAL_LINKS[key].url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-background"
                            >
                                {SOCIAL_LINKS[key].icon}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
