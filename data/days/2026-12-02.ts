import type { DailySet } from "@/data/days/days";

// Ballet images
import pirouette from "../../public/images/2026-12-02/ballet/pirouette.jpg";
import arabesque from "../../public/images/2026-12-02/ballet/arabesque.jpg";
import plie from "../../public/images/2026-12-02/ballet/plie.jpg";
import jete from "../../public/images/2026-12-02/ballet/jete.jpg";
import releve from "../../public/images/2026-12-02/ballet/releve.jpg";
import pasDeDeux from "../../public/images/2026-12-02/ballet/pas-de-deux.jpg";
import chasse from "../../public/images/2026-12-02/ballet/chasse.jpg";

// Rock images
import granite from "../../public/images/2026-11-10/granite.jpg";
import basalt from "../../public/images/2026-12-02/rocks/basalt.jpg";
import obsidian from "../../public/images/2026-11-10/obsidian.jpg";
import pumice from "../../public/images/2026-12-02/rocks/pumice.jpg";
import marble from "../../public/images/2026-12-02/rocks/marble.jpg";
import slate from "../../public/images/2026-12-02/rocks/slate.jpg";
import gneiss from "../../public/images/2026-12-02/rocks/gneiss.jpg";
import quartzite from "../../public/images/2026-12-02/rocks/quartzite.jpg";
import limestone from "../../public/images/2026-12-02/rocks/limestone.jpg";
import sandstone from "../../public/images/2026-12-02/rocks/sandstone.jpg";
import shale from "../../public/images/2026-12-02/rocks/shale.jpg";
import conglomerate from "../../public/images/2026-12-02/rocks/conglomerate.jpg";

// Artwork images (reused from 2026-11-22)
import theScream from "../../public/images/2026-11-22/the-scream.jpg";
import theStarryNight from "../../public/images/2026-11-22/the-starry-night.jpg";
import thePersistenceOfMemory from "../../public/images/2026-11-22/the-persistence-of-memory.jpg";
import girlWithPearlEarring from "../../public/images/2026-11-22/girl-with-a-pearl-earring.jpg";
import comedian from "../../public/images/2026-11-22/comedian.jpg";
import fountain from "../../public/images/2026-11-22/fountain.jpg";
import guernica from "../../public/images/2026-11-22/guernica.jpg";
import campbellsSoupCans from "../../public/images/2026-11-22/campbells-soup-cans.jpg";
import theGreatWave from "../../public/images/2026-11-22/the-great-wave-off-kanagawa.jpg";
import theTreacheryOfImages from "../../public/images/2026-11-22/the-treachery-of-images.jpg";

const day: DailySet = {
    date: "2026-12-02",
    author: "Ann",
    orbs: [
        {
            id: "ballet-terminology",
            title: "Ballet Terms",
            category: "language",
            type: "matching",
            instructions: "Match each ballet term to its meaning.",
            thresholds: [2, 5, 9],
            promptLabel: "Term",
            answerLabel: "Meaning",
            questions: [
                {
                    prompt: "Pirouette",
                    answer: { text: "A turn performed on one foot." },
                    explanationImage: { src: pirouette, alt: "" },
                },
                {
                    prompt: "Arabesque",
                    answer: { text: "A pose balancing on one leg with the other extended behind." },
                    explanationImage: { src: arabesque, alt: "" },
                },
                {
                    prompt: "Plié",
                    answer: { text: "A bending of the knees." },
                    explanationImage: { src: plie, alt: "" },
                },
                {
                    prompt: "Jeté",
                    answer: { text: "A leap from one foot to the other." },
                    explanationImage: { src: jete, alt: "" },
                },
                {
                    prompt: "Relevé",
                    answer: { text: "Rising onto the balls of the feet or toes." },
                    explanationImage: { src: releve, alt: "" },
                },
                {
                    prompt: "Pas de deux",
                    answer: { text: "A dance performed by two dancers." },
                    explanationImage: { src: pasDeDeux, alt: "" },
                },
                {
                    prompt: "Adagio",
                    answer: { text: "Slow, sustained movements." },
                },
                {
                    prompt: "En pointe",
                    answer: { text: "Dancing on the tips of the toes." },
                },
                {
                    prompt: "Fouetté",
                    answer: { text: "A whipping movement of the leg, often used during a turn." },
                },
                {
                    prompt: "Chassé",
                    answer: { text: "A gliding step in which one foot chases the other." },
                    explanationImage: { src: chasse, alt: "" },
                },
            ],
        },
        {
            id: "rocks-4-jocks-ii",
            title: "Rock 4 Jocks",
            category: "science",
            type: "categorization",
            instructions: "Classify each rock by how it formed.",
            thresholds: [3, 6, 10],
            categories: ["Igneous", "Metamorphic", "Sedimentary"],
            questions: [
                {
                    prompt: "Granite",
                    category: "Igneous",
                    explanation: "Forms when magma cools slowly underground.",
                    explanationImage: { src: granite, alt: "" },
                },
                {
                    prompt: "Basalt",
                    category: "Igneous",
                    explanation: "Forms when lava cools rapidly at or near the surface.",
                    explanationImage: { src: basalt, alt: "" },
                },
                {
                    prompt: "Obsidian",
                    category: "Igneous",
                    explanation: "Volcanic glass formed when lava cools very rapidly.",
                    explanationImage: { src: obsidian, alt: "" },
                },
                {
                    prompt: "Pumice",
                    category: "Igneous",
                    explanation: "A porous volcanic rock formed from gas-rich lava.",
                    explanationImage: { src: pumice, alt: "" },
                },
                {
                    prompt: "Marble",
                    category: "Metamorphic",
                    explanation: "Limestone transformed by heat and pressure.",
                    explanationImage: { src: marble, alt: "" },
                },
                {
                    prompt: "Slate",
                    category: "Metamorphic",
                    explanation: "Shale transformed under relatively low-grade metamorphism.",
                    explanationImage: { src: slate, alt: "" },
                },
                {
                    prompt: "Gneiss",
                    category: "Metamorphic",
                    explanation: "A metamorphic rock with characteristic banding.",
                    explanationImage: { src: gneiss, alt: "" },
                },
                {
                    prompt: "Quartzite",
                    category: "Metamorphic",
                    explanation: "Sandstone transformed through heat and pressure.",
                    explanationImage: { src: quartzite, alt: "" },
                },
                {
                    prompt: "Limestone",
                    category: "Sedimentary",
                    explanation: "Often formed from accumulated calcium carbonate, including shells.",
                    explanationImage: { src: limestone, alt: "" },
                },
                {
                    prompt: "Sandstone",
                    category: "Sedimentary",
                    explanation: "Formed from cemented sand-sized grains.",
                    explanationImage: { src: sandstone, alt: "" },
                },
                {
                    prompt: "Shale",
                    category: "Sedimentary",
                    explanation: "Formed from compacted mud and clay.",
                    explanationImage: { src: shale, alt: "" },
                },
                {
                    prompt: "Conglomerate",
                    category: "Sedimentary",
                    explanation: "Formed from rounded rock fragments cemented together.",
                    explanationImage: { src: conglomerate, alt: "" },
                },
            ],
        },
        {
            id: "national-parks",
            title: "America the Beautiful",
            category: "geography",
            type: "matching",
            instructions: "Match each national park to the state where it is located.",
            thresholds: [2, 5, 9],
            promptLabel: "National Park",
            answerLabel: "State",
            questions: [
                {
                    prompt: "Acadia",
                    answer: { text: "Maine" },
                },
                {
                    prompt: "Zion",
                    answer: { text: "Utah" },
                },
                {
                    prompt: "Everglades",
                    answer: { text: "Florida" },
                },
                {
                    prompt: "Grand Canyon",
                    answer: { text: "Arizona" },
                },
                {
                    prompt: "Glacier",
                    answer: { text: "Montana" },
                },
                {
                    prompt: "Olympic",
                    answer: { text: "Washington" },
                },
                {
                    prompt: "Rocky Mountain",
                    answer: { text: "Colorado" },
                },
                {
                    prompt: "Badlands",
                    answer: { text: "South Dakota" },
                },
                {
                    prompt: "Big Bend",
                    answer: { text: "Texas" },
                },
                {
                    prompt: "Joshua Tree",
                    answer: { text: "California" },
                },
            ],
        },
        {
            id: "famous-artworks-ii",
            title: "Art History",
            category: "pop-culture",
            type: "matching",
            instructions: "Match each artist to an artwork they created.",
            thresholds: [2, 5, 9],
            promptLabel: "Artist",
            answerLabel: "Artwork",
            questions: [
                {
                    prompt: "Edvard Munch",
                    answerImage: { src: theScream, alt: "" },
                },
                {
                    prompt: "Vincent van Gogh",
                    answerImage: { src: theStarryNight, alt: "" },
                },
                {
                    prompt: "Salvador Dalí",
                    answerImage: { src: thePersistenceOfMemory, alt: "" },
                },
                {
                    prompt: "Johannes Vermeer",
                    answerImage: { src: girlWithPearlEarring, alt: "" },
                },
                {
                    prompt: "Maurizio Cattelan",
                    answerImage: { src: comedian, alt: "" },
                },
                {
                    prompt: "Marcel Duchamp",
                    answerImage: { src: fountain, alt: "" },
                },
                {
                    prompt: "Pablo Picasso",
                    answerImage: { src: guernica, alt: "" },
                },
                {
                    prompt: "Andy Warhol",
                    answerImage: { src: campbellsSoupCans, alt: "" },
                },
                {
                    prompt: "Hokusai",
                    answerImage: { src: theGreatWave, alt: "" },
                },
                {
                    prompt: "René Magritte",
                    answerImage: { src: theTreacheryOfImages, alt: "" },
                },
            ],
        },
    ],
};

export default day;