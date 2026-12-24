import { IoDocumentText } from "react-icons/io5";

export const PUBLICATIONS = [
    {
        title: "Journal Articles",
        icon: <IoDocumentText className="size-10 rounded-xl text-cyan-500" />,
        points: [
            {
                title: (
                    <p>
                        M.A.Islam, “Distributed ledger technology based
                        integrated healthcare solution for bangladesh
                        (blockchain)”, IEEE Access, vol. 11, 2022. DOI:{" "}
                        <a
                            href="https://www.doi.org/10.1109/ACCESS.2023.3279724"
                            className="text-cyan-500 hover:underline"
                        >
                            10.1109/ACCESS.2023.3279724
                        </a>
                        .
                       <br/>💰 <b>Funded by the <i>Research Council of Norway</i> 🇳🇴.</b>
                    </p>
                ),
                image: "images/publisher/ieee_access.png",
            },
            {
                title: (
                    <p>
                        <b>Md. Ariful Islam</b>, S. Sikder, D. Maitra, Md. Antonin Islam,
                        A. Y. Raad, M. S. U. Miah, and M. M. I. Khan, “DORI: A Distributed
                        Observation and Reconciliation Interface for Multi-Source Blockchain
                        Event Synchronization in Cloud-Native Systems”, Future Internet (MDPI),
                        vol. 18, no. 12, art. 689, 2026.{" "}
                        <strong>Special Issue: </strong>Cloud Computing and Service Computing:
                        Synergies, Innovations, and Future Directions. DOI:{" "}
                        <a
                            href="https://doi.org/10.3390/fi18120689"
                            className="text-cyan-500 hover:underline"
                        >
                            10.3390/fi18120689
                        </a>
                        .
                        <br />⚔️ <b>Funded by <i>Forsvaret</i> (Norwegian Armed Forces), Research Department, PO No. 4502825415 🇳🇴.</b>
                    </p>
                ),
                image: "images/publisher/mdpi.jpg",
            },
        ],
    },
    
    {
        title: "Conference Proceedings",
        icon: <IoDocumentText className="size-10 rounded-xl text-cyan-500" />,
        points: [
            {
                title: (
                    <p>
                        M.A.Islam, “Unlocking defi literacy: Understanding nft market microstructure in the decentralized finance landscape”, in 🇮🇪 ICBC 2024: 
                        2nd IEEE International Workshop on Cryptocurrency Exchanges (CryptoEx 2024), Dublin, Ireland, 2024.
                        DOI:{" "}
                        <a
                            href="https://doi.org/10.1109/ICBC59979.2024.10634338"
                            className="text-cyan-500 hover:underline"
                        >
                            10.1109/ICBC59979.2024.10634338
                        </a>
                    </p>
                ),
                image: "images/publisher/ieee_icbc.png",
            },
            {
                title: (
                    <p>
                        M.A.Islam, “An automated monitoring and environmental control system 
                        for laboratory-scale cultivation of oyster mushrooms using the internet 
                        of agricultural thing (ioat)”, in 🇧🇩 ICCA ’2022: Proceedings of the 
                        2nd International Conference on Computing Advancements, Dhaka, Bangladesh, 2022.
                        DOI:{" "}
                        <a
                            href="https://doi.org/10.1145/3542954.3542985"
                            className="text-cyan-500 hover:underline"
                        >
                            10.1145/3542954.3542985
                        </a>
                    </p>
                ),
                image: "images/publisher/acm.jpg",
            },
            {
                title: (
                    <p>
                        International Conference on Software Engineering® - ICSE 2026 “Beyond Vendor Lock-In: Hybrid EVM-based Event-Driven Architecture for Cross-Organization Collaboration”
                        DOI:{" "}
                        <a
                            href="https://dl.acm.org/doi/10.1145/3786157.3788572"
                            className="text-cyan-500 hover:underline"
                        >
                            10.1145/3786157.3788572
                        </a>
                    </p>
                ),
                image: "images/publisher/icse-2026-logo.png",
            },
        ],
    },

    {
        title: "Preprints",
        icon: <IoDocumentText className="size-10 rounded-xl text-cyan-500" />,
        points: [
            {
                title: (
                    <p>
                        S. Karmaker, S. Sikder, <b>Md. Ariful Islam</b>, and M. S. Ferdous,
                        “Polynomial Batch Accumulators for Onboarding-Dominant
                        Zero-Knowledge Membership Proofs”, Cryptology ePrint Archive,
                        Paper 2026/2714, 2026. Preprint:{" "}
                        <a
                            href="https://eprint.iacr.org/2026/2714"
                            className="text-cyan-500 hover:underline"
                        >
                            eprint.iacr.org/2026/2714
                        </a>
                    </p>
                ),
                image: "images/publisher/iacr.png",
            },
        ],
    },

];
