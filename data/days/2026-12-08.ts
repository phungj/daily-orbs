import type { DailySet } from "./days";

// Fantasia excerpt images
import rhapsodyInBlue from "../../public/images/2026-12-08/rhapsodyinblue.png";
import nutcrackerSuite from "../../public/images/2026-12-08/nutcracker.png";
import toccataAndFugue from "../../public/images/2026-12-08/toccata.png";
import pompAndCircumstance from "../../public/images/2026-12-08/pompandcircumstance.png";
import symphonyNo5 from "../../public/images/2026-12-08/beethovensfifth.png";
import firebirdSuite from "../../public/images/2026-12-08/firebird.png";
import nightOnBaldMountain from "../../public/images/2026-12-08/nightonbaldmountain.png";
import sorcerersApprentice from "../../public/images/2026-12-08/sorcerers.png";

// --------------------------------------------------
// Daily Set
// --------------------------------------------------

const dailySet: DailySet = {
    date: "2026-12-08",
    author: "Parker",
    orbs: [
        // --------------------------------------------------
        // Language: Hello, World
        // --------------------------------------------------

        {
            id: "hello-world",
            type: "matching",
            title: "Hello, World",
            category: "language",
            instructions:
                "Match the programming language to the organization that its creators were employed by at the time of its creation. The organization may not have necessarily been sponsoring the creation of the language.",
            thresholds: [3, 7, 11],
            promptLabel: "Programming Language",
            answerLabel: "Organization",
            questions: [
                {
                    prompt: "JavaScript",
                    answer: {
                        text: "Netscape",
                    },
                    explanation:
                        "Brendan Eich was hired by Netscape to create a language “to help non-programmers create dynamic, interactive Web sites”. He made the first version in 10 days, to meet the deadline for inclusion in Netscape Navigator 2.0.",
                },
                {
                    prompt: "SQL",
                    answer: {
                        text: "IBM",
                    },
                    explanation:
                        "Created for System R, it was originally called SEQUEL as a pun on the QUEL language used in the Ingres DBMS. The vowels were eventually dropped due to a trademark dispute, and it was given the backronym “Structured Query Language”. That, or Scott Forstie invented it for the AS/400 and named it after himself. Who knows which story is real?",
                },
                {
                    prompt: "HTML",
                    answer: {
                        text: "CERN",
                        aliases: ["European Organization for Nuclear Research"],
                    },
                    explanation:
                        "Tim Berners-Lee proposed and developed the first HTML standard while working as a researcher at CERN. He requested formal adoption and funding for the project, but CERN declined.",
                },
                {
                    prompt: "Python",
                    answer: {
                        text: "CWI",
                        aliases: [
                            "National Research Institute for Mathematics and Computer Science",
                        ],
                    },
                    explanation:
                        "Created by Guido van Rossum as a successor for the ABC programming language, the goal was to add support for exception handling and the Amoeba operating system (also a CWI project).",
                },
                {
                    prompt: "TypeScript",
                    answer: {
                        text: "Microsoft",
                    },
                    explanation:
                        "Microsoft created TypeScript because they had “increasingly heard from customers that writing application-scale JavaScript [was] just too hard.” The project was led by Anders Hejlsberg, who also led the creation of C#.",
                },
                {
                    prompt: "Java",
                    answer: {
                        text: "Sun Microsystems",
                        aliases: ["Sun"],
                    },
                    explanation:
                        "Created by Sun Microsystems as the language for their new platform for smart devices, it was originally called Oak, in reference to the oak tree outside co-creator Bill Joy’s office. It was later renamed to Java, either in reference to the Island of Java in Indonesia, or in reference to all of the coffee the creators were drinking.",
                },
                {
                    prompt: "C",
                    answer: {
                        text: "Bell Labs",
                        aliases: ["Bell Laboratories"],
                    },
                    explanation:
                        "In support of development on Unix, Dennis Ritchie modified co-worker Ken Thompson’s B programming language to add new data types, pointers, and return values. He originally called it “New B”, before renaming it to C.",
                },
                {
                    prompt: "Rust",
                    answer: {
                        text: "Mozilla",
                    },
                    explanation:
                        "Frustrated by the software crashing in the elevator in his apartment building, creator Graydon Hoare designed the language in his free time while working at Mozilla. When he eventually began speaking internally about it, executives became interested in its potential use in creating a safe web browser engine, and officially sponsored the project.",
                },
                {
                    prompt: "Go",
                    answer: {
                        text: "Google",
                    },
                    explanation:
                        "With the rise of multicore, networked machines, and with a general dislike of languages used internally at Google (especially C++), designers created a language with a focus on static typing, readability, and high performance. The original designers included Ken Thompson, who wrote the precursor to the C programming language.",
                },
                {
                    prompt: "Kotlin",
                    answer: {
                        text: "JetBrains",
                    },
                    explanation:
                        "Not finding a suitable JVM language that met their needs for their projects (except Scala, which had slow compilation times), designer Andrey Breslav led the creation of Kotlin. It would eventually go on to replace Java as the preferred language for Android apps.",
                },
                {
                    prompt: "Lua",
                    answer: {
                        text: "Tecgraf",
                        aliases: [
                            "Computer Graphics Technology Group",
                            "Pontifical Catholic University of Rio de Janeiro",
                            "PUC-Rio",
                        ],
                    },
                    explanation:
                        "PUC-Rio professor Roberto Ierusalimschy, alongside other members of Tecgraf, created Lua as a language to use for embedding into any of its hardware and software solutions it would sell to clients. They created almost all of their software in-house due to strong trade barriers for hardware and software that existed at the time in Brazil, making it nearly impossible for Brazilian businesses to import these items.",
                },
                {
                    prompt: "Swift",
                    answer: {
                        text: "Apple",
                    },
                    explanation:
                        "Needing to replace Objective-C, which remained nearly unchanged since the 1980s, Chris Lattner started developing Swift, taking inspiration from a wide array of languages available at the time. It would eventually pass Objective-C in popularity for apps on the App Store in 2018.",
                },
            ],
        },

        // --------------------------------------------------
        // Science: Best-selling Game Consoles
        // --------------------------------------------------

        {
            id: "best-selling-game-consoles",
            type: "free-response",
            title: "Best-selling: Game Consoles",
            category: "science",
            instructions:
                "List the top 10 best-selling video game consoles, according to Wikipedia. Answers in the top 20 will not cost a life.  List includes data from sources as recent as November 2026.  Units in millions of units sold.",
            thresholds: [2, 5, 9],
            prompt: "",
            answers: [
                {
                    text: "PlayStation 2",
                    aliases: ["PS2"],
                    explanation: "160",
                },
                {
                    text: "Nintendo Switch",
                    aliases: ["Switch", "Switch 1"],
                    explanation: "157.2",
                },
                {
                    text: "Nintendo DS",
                    aliases: ["DS", "DSi"],
                    explanation: "154.02",
                },
                {
                    text: "Game Boy",
                    aliases: [
                        "Game Boy Color",
                        "GB",
                        "GBC",
                        "Game Boy Pocket",
                        "Game Boy Light",
                    ],
                    explanation: "118.69",
                },
                {
                    text: "PlayStation 4",
                    aliases: ["PS4"],
                    explanation: "117.2",
                },
                {
                    text: "PlayStation",
                    aliases: ["PlayStation 1", "PS1"],
                    explanation: "102.49",
                },
                {
                    text: "Wii",
                    aliases: ["Nintendo Wii"],
                    explanation: "101.63",
                },
                {
                    text: "PlayStation 5",
                    aliases: ["PS5"],
                    explanation: "100",
                },
                {
                    text: "PlayStation 3",
                    aliases: ["PS3"],
                    explanation: "87.4",
                },
                {
                    text: "Xbox 360",
                    explanation: "84",
                },
            ],
            safeAnswers: [
                {
                    text: "Game Boy Advance",
                    aliases: ["GBA"],
                    explanation: "81.51",
                },
                {
                    text: "PlayStation Portable",
                    aliases: ["PSP"],
                    explanation: "80",
                },
                {
                    text: "Nintendo 3DS",
                    aliases: ["3DS", "2DS"],
                    explanation: "75.94",
                },
                {
                    text: "Nintendo Entertainment System",
                    aliases: ["NES", "Family Computer", "Famicom"],
                    explanation: "61.91",
                },
                {
                    text: "Xbox One",
                    explanation: "58",
                },
                {
                    text: "Super Nintendo Entertainment System",
                    aliases: ["SNES", "Super Famicom"],
                    explanation: "49.1",
                },
                {
                    text: "Xbox Series X/S",
                    aliases: ["Xbox Series X", "Xbox Series S"],
                    explanation: "35",
                },
                {
                    text: "Nintendo 64",
                    aliases: ["N64"],
                    explanation: "32.93",
                },
                {
                    text: "Mega Drive",
                    aliases: ["Genesis", "Sega Genesis"],
                    explanation: "30.75",
                },
                {
                    text: "Atari 2600",
                    explanation: "30",
                },
            ],
        },

        // --------------------------------------------------
        // Geography: Who's on First?
        // --------------------------------------------------

        {
            id: "whos-on-first-ii",
            type: "free-response",
            title: "Who's on First?",
            category: "geography",
            explanationDisplay: "below",
            instructions:
                "List the seven main ways a batter can reach first base, according to the official Major League Baseball rulebook.",
            thresholds: [2, 4, 6],
            prompt: "",
            answers: [
                {
                    text: "Base Hit",
                    aliases: [
                        "Hit",
                        "Single",
                        "Double",
                        "Triple",
                        "Home Run",
                        "H",
                        "1B",
                        "2B",
                        "3B",
                        "HR",
                        "Bunt"
                    ],
                    explanation:
                        "Defined in Rule 9.05(a), this primarily constitutes the batter-runner putting the ball in play, having the ball first hit the ground, a fence, or a fielder (who doesn’t complete a catch), and the fielding team failing to secure the out before the batter-runner safely reaches first base. There are some exceptions to this rule, which are defined in Rule 9.05(b), and some of those exceptions are other answers to this question.",
                },
                {
                    text: "Base on Balls",
                    aliases: [
                        "Walk",
                        "Intentional Walk",
                        "BB",
                        "IBB",
                    ],
                    explanation:
                        "Defined in Rule 5.05(b)(1), a batter is awarded first base if the pitcher makes four pitches outside the strike zone during the batter’s time at bat. This also includes a team deciding to intentionally walk a batter, which up until 2017, still required the pitcher to throw four pitches. Now, an intentional walk can be signaled by the manager, without the need to throw any pitches.",
                },
                {
                    text: "Hit by Pitch",
                    aliases: ["Hit Batter", "HBP"],
                    explanation:
                        "Defined in Rule 5.05(b)(2), a batter is awarded first base if they are struck by a pitch outside the strike zone, provided that the batter didn’t swing at the pitch, and they made an attempt to avoid being touched by the ball.",
                },
                {
                    text: "Error",
                    aliases: ["E"],
                    explanation:
                        "Defined in Rules 9.05(b) and 9.12(a), if a batter-runner puts a ball in play, and in the course of the play, a fielder makes a mistake that prevents their team from recording the out (in the opinion of the Official Scorer), the batter-runner will be credited with reaching first base due to an Error by a fielder. The rulebook makes the distinction that the Official Scorer should only award errors if the fielder could have made the play with “ordinary effort”, ensuring fielders attempting unsuccessful extraordinary plays are not punished for attempting such plays.",
                },
                {
                    text: "Fielder's Choice",
                    aliases: [
                        "Fielders Choice",
                        "Forceout",
                        "Force out",
                        "FC",
                        "FO",
                    ],
                    explanation:
                        "Defined in Rule 9.05(b), if a batter-runner puts a ball in play, and the fielding team chooses to put out a different runner, and in the opinion of the Official Scorer, they could have instead successfully put out the batter-runner with ordinary effort, the batter-runner will be credited with reaching first base due to a Fielder’s Choice. MLB also calls this reaching due to a “Forceout”, where the preceding runner was “forced out” after being required to advance when the batter became a runner.",
                },
                {
                    text: "Catcher's Interference",
                    aliases: ["Catchers Interference", "CI"],
                    explanation:
                        "Defined in Rules 5.05(b)(3) and 6.01(c), a batter is awarded first base if the catcher interferes with them attempting to put the ball in play. Most commonly, this occurs when, while attempting to swing the bat, the batter hits the catcher’s glove.",
                },
                {
                    text: "Dropped Third Strike",
                    aliases: [
                        "Strikeout Wild Pitch",
                        "Strikeout Passed Ball",
                        "KWP",
                        "KBP",
                    ],
                    explanation:
                        "Defined in Rule 5.05(a)(2), a batter-runner may attempt to advance to first base after a pitch that results in the third strike on them is not caught by the catcher before it hits the ground, a fence, or the catcher. If the batter-runner reaches first base before the fielding team can put them out, they are credited with a Strikeout, and either the pitcher is credited with a Wild Pitch, or the catcher is credited with a Passed Ball (depending on who the Official Scorer believes is responsible for the dropped third strike).",
                },
            ],
            safeAnswers: [
                {
                    text: "Strikeout",
                    aliases: ["Strike out"],
                    explanation:
                        "On the right track, but needs to be more descriptive."
                },
                {
                    text: "Balls",
                    aliases: ["Ball"],
                    explanation:
                        "On the right track, but needs to be more descriptive."
                }
            ],
        },

        // --------------------------------------------------
        // Pop Culture: Sight-reading: Fantasia
        // --------------------------------------------------

        {
            id: "sight-reading-i",
            type: "matching",
            title: "Sight-reading: Fantasia",
            category: "pop-culture",
            instructions:
                "Match each classical work with its excerpt below. All pieces appeared in either Disney's Fantasia (1940) or Fantasia 2000.",
            thresholds: [2, 4, 7],
            promptLabel: "Classical Work",
            answerLabel: "Musical Excerpt",
            questions: [
                {
                    prompt: "Rhapsody in Blue (Gershwin)",
                    answerImage: {
                        src: rhapsodyInBlue,
                        alt: "",
                    },
                    explanationAudio: {
                        src: "/audio/2026-12-08/rhapsodyinblue.ogg",
                        alt: "",
                    },
                },
                {
                    prompt: "The Nutcracker Suite (Tchaikovsky)",
                    answerImage: {
                        src: nutcrackerSuite,
                        alt: "",
                    },
                    explanationAudio: {
                        src: "/audio/2026-12-08/nutcracker.ogg",
                        alt: "",
                    },
                },
                {
                    prompt: "Toccata and Fugue in D Minor, BWV 565 (Bach)",
                    answerImage: {
                        src: toccataAndFugue,
                        alt: "",
                    },
                    explanationAudio: {
                        src: "/audio/2026-12-08/toccata.ogg",
                        alt: "",
                    },
                },
                {
                    prompt: "Pomp and Circumstance March No. 1 (Elgar)",
                    answerImage: {
                        src: pompAndCircumstance,
                        alt: "",
                    },
                    explanationAudio: {
                        src: "/audio/2026-12-08/pompandcircumstance.ogg",
                        alt: "",
                    },
                },
                {
                    prompt: "Symphony No. 5 (Beethoven)",
                    answerImage: {
                        src: symphonyNo5,
                        alt: "",
                    },
                    explanationAudio: {
                        src: "/audio/2026-12-08/beethovensfifth.ogg",
                        alt: "",
                    },
                },
                {
                    prompt: "Firebird Suite (Stravinsky)",
                    answerImage: {
                        src: firebirdSuite,
                        alt: "",
                    },
                    explanationAudio: {
                        src: "/audio/2026-12-08/firebird.ogg",
                        alt: "",
                    },
                },
                {
                    prompt: "Night on Bald Mountain (Mussorgsky)",
                    answerImage: {
                        src: nightOnBaldMountain,
                        alt: "",
                    },
                    explanationAudio: {
                        src: "/audio/2026-12-08/nightonbaldmountain.ogg",
                        alt: "",
                    },
                },
                {
                    prompt: "The Sorcerer's Apprentice (Dukas)",
                    answerImage: {
                        src: sorcerersApprentice,
                        alt: "",
                    },
                    explanationAudio: {
                        src: "/audio/2026-12-08/sorcerers.ogg",
                        alt: "",
                    },
                },
            ],
        },
    ],
};

export default dailySet;
