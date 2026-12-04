import type { DailySet } from "@/data/days/days";

import submarineSuperstructure from "../../public/images/2026-12-04/superstructure.jpg";
import submarineBallast from "../../public/images/2026-12-04/ballast.jpg";
import submarineScrews from "../../public/images/2026-12-04/screws.jpg";
import submarineRudder from "../../public/images/2026-12-04/rudder.jpg";
import submarinePeriscope from "../../public/images/2026-12-04/periscope.jpg";
import submarineSnorkel from "../../public/images/2026-12-04/snorkel.jpg";
import submarineDivingPlanes from "../../public/images/2026-12-04/diving-planes.jpg";
import submarineMissileTubes from "../../public/images/2026-12-04/missile-tubes.jpg";
import submarineTorpedoTubes from "../../public/images/2026-12-04/torpedo-tubes.jpg";
import submarineBaffles from "../../public/images/2026-12-04/baffles.jpg";

const day: DailySet = {
    date: '2026-12-04',
    orbs: [
        {
            id: "the-worst-language-i",
            title: "The Worst Language",
            category: "language",
            type: "matching",
            instructions: "Match each word to its definition.",
            thresholds: [2, 5, 9],
            promptLabel: "Word",
            answerLabel: "Definition",
            questions: [
                {
                    prompt: "Spatchcock",
                    answer: { text: "To split and flatten a chicken or other bird before cooking." },
                    explanation:
                        "The word refers both to the preparation method and, historically, to a bird prepared this way. It is especially common in British and Irish cooking terminology.",
                },
                {
                    prompt: "Kitsch",
                    answer: { text: "Art or objects considered gaudy, overly sentimental, or in poor taste." },
                    explanation:
                        "The term came into use in German during the 19th century. Kitsch often imitates high art or luxury while relying on obvious sentimentality or decoration.",
                },
                {
                    prompt: "Tam o' Shanter",
                    answer: { text: "A traditional Scottish woolen cap with a flat, round crown and pom-pom." },
                    explanation:
                        "Named after the protagonist of Robert Burns's 1790 poem of the same name. The cap is traditionally associated with Scottish dress.",
                },
                {
                    prompt: "Apoplectic",
                    answer: { text: "Overcome with extreme anger or rage." },
                    explanation:
                        "Originally associated with apoplexy, an old medical term for a sudden loss of consciousness or paralysis. Its modern figurative use describes someone absolutely furious.",
                },
                {
                    prompt: "Conniption",
                    answer: { text: "A fit of anger, excitement, or hysterical agitation." },
                    explanation:
                        "Usually appears in the expression 'have a conniption' or 'have a conniption fit.' Its precise origin is uncertain.",
                },
                {
                    prompt: "Defenestration",
                    answer: { text: "The act of throwing someone or something out of a window." },
                    explanation:
                        "From Latin roots meaning 'out of' and 'window.' The word is especially associated with the Defenestrations of Prague, historical incidents in which political opponents were thrown from windows.",
                },
                {
                    prompt: "Susurrus",
                    answer: { text: "A soft whispering, murmuring, or rustling sound." },
                    explanation:
                        "Derived from Latin susurrus, meaning a whisper or hum. It is often used to describe the sound of wind through leaves or quiet voices.",
                },
                {
                    prompt: "Obdurate",
                    answer: { text: "Stubbornly refusing to change one's opinion or course of action." },
                    explanation:
                        "An obdurate person is not merely persistent; they are hardened against persuasion or appeals. The word comes from Latin roots meaning to make hard.",
                },
                {
                    prompt: "Perspicacious",
                    answer: { text: "Having keen insight or the ability to understand things quickly." },
                    explanation:
                        "A perspicacious person is perceptive and discerning, especially when recognizing details or implications others might miss.",
                },
                {
                    prompt: "Tergiversate",
                    answer: { text: "To evade a clear position, or to repeatedly change one's opinions or loyalties." },
                    explanation:
                        "Derived from Latin tergiversari, meaning to turn one's back. It often implies evasiveness or a lack of commitment.",
                },
            ],
        },
        {
            id: "iron-wolf-i",
            title: "Iron Wolf",
            category: "science",
            type: "matching",
            instructions: "Match each submarine component to its image.",
            thresholds: [2, 5, 9],
            promptLabel: "Component",
            answerLabel: "Image",
            questions: [
                {
                    prompt: "Superstructure",
                    answerImage: { src: submarineSuperstructure, alt: "" },
                    explanation:
                        "The superstructure is the structure built above a submarine's pressure hull. On many modern submarines, the prominent streamlined structure is commonly called the sail.",
                },
                {
                    prompt: "Ballast tanks",
                    answerImage: { src: submarineBallast, alt: "" },
                    explanation:
                        "To dive, a submarine floods its main ballast tanks with water, reducing its buoyancy. To surface, compressed air forces the water out, making the submarine positively buoyant.",
                },
                {
                    prompt: "Screws",
                    answerImage: { src: submarineScrews, alt: "" },
                    explanation:
                        "Screws are naval propellers. Their rotation pushes water backward, producing forward thrust. Their design is important for both efficiency and reducing noise.",
                },
                {
                    prompt: "Rudder",
                    answerImage: { src: submarineRudder, alt: "" },
                    explanation:
                        "The rudder changes the direction of water flowing around the submarine, turning its bow. It is distinct from the diving planes, which primarily control vertical movement.",
                },
                {
                    prompt: "Periscope",
                    answerImage: { src: submarinePeriscope, alt: "" },
                    explanation:
                        "A periscope allows a submerged submarine to observe the surface without exposing its hull. Modern submarines may use photonic masts with cameras instead of traditional optical periscopes.",
                },
                {
                    prompt: "Snorkel",
                    answerImage: { src: submarineSnorkel, alt: "" },
                    explanation:
                        "A snorkel is a retractable mast that lets a diesel-electric submarine draw in atmospheric air and expel engine exhaust while running its diesel engines near the surface.",
                },
                {
                    prompt: "Diving planes",
                    answerImage: { src: submarineDivingPlanes, alt: "" },
                    explanation:
                        "Diving planes are movable hydrofoils that help control a submarine's depth and pitch. They work by changing the flow of water around the submarine as it moves.",
                },
                {
                    prompt: "Missile tubes",
                    answerImage: { src: submarineMissileTubes, alt: "" },
                    explanation:
                        "Missile tubes allow submarines to launch missiles while submerged. Ballistic-missile submarines carry tubes for strategic weapons, while other submarines may carry cruise missiles.",
                },
                {
                    prompt: "Torpedo tubes",
                    answerImage: { src: submarineTorpedoTubes, alt: "" },
                    explanation:
                        "Torpedo tubes are pressurized launch systems, usually located in the bow. They can also be used to deploy mines or other equipment, depending on the submarine.",
                },
                {
                    prompt: "Baffles",
                    answerImage: { src: submarineBaffles, alt: "" },
                    explanation:
                        "A submarine's propeller and machinery generate noise that can interfere with sonar reception behind the vessel. The resulting acoustic blind spot is called the baffles. Submariners sometimes maneuver to clear this area and check for pursuers.",
                },
            ],
        },
        {
            id: "theater-of-operations-ii",
            title: "Theater of Operations",
            category: "geography",
            type: "categorization",
            instructions: "Identify whether each military operation is real or fictional. Every fictional operation comes from a piece of media.",
            thresholds: [3, 6, 10],
            categories: ["Real", "Fictional"],
            questions: [
                {
                    prompt: "Operation Overlord",
                    category: "Real",
                    explanation:
                        "The Allied invasion of northwestern Europe, beginning with the Normandy landings on June 6, 1944.",
                },
                {
                    prompt: "Operation Crossbow",
                    category: "Fictional",
                },
                {
                    prompt: "Operation Torch",
                    category: "Real",
                    explanation:
                        "The Allied landings in French North Africa in November 1942, targeting Morocco and Algeria.",
                },
                {
                    prompt: "Operation Daredevil",
                    category: "Fictional",
                },
                {
                    prompt: "Operation Husky",
                    category: "Real",
                    explanation:
                        "The Allied invasion of Sicily in July 1943, opening the campaign to knock Italy out of World War II.",
                },
                {
                    prompt: "Operation Seabird",
                    category: "Fictional",
                },
                {
                    prompt: "Operation Desert Shield",
                    category: "Real",
                    explanation:
                        "The 1990 deployment of coalition forces to defend Saudi Arabia following Iraq's invasion of Kuwait.",
                },
                {
                    prompt: "Operation Hush",
                    category: "Fictional",
                },
                {
                    prompt: "Operation Desert Storm",
                    category: "Real",
                    explanation:
                        "The 1991 coalition air and ground campaign to expel Iraqi forces from Kuwait.",
                },
                {
                    prompt: "Operation Frostwave",
                    category: "Fictional",
                },
                {
                    prompt: "Operation Iraqi Freedom",
                    category: "Real",
                    explanation:
                        "The 2003 US-led invasion of Iraq and subsequent military campaign.",
                },
                {
                    prompt: "Operation Constantine",
                    category: "Fictional",
                },
            ],
        },
        {
            id: "cheap-or-expensive-i",
            title: "Cheap or Expensive?",
            category: "pop-culture",
            type: "categorization",
            instructions: "Decide whether each item originated as an inexpensive, accessible product or as an expensive luxury. Consider its historical origins rather than its modern reputation.",
            thresholds: [3, 6, 10],
            categories: ["Cheap", "Expensive"],
            questions: [
                {
                    prompt: "Anime",
                    category: "Cheap",
                    explanation:
                        "The television anime model pioneered by Osamu Tezuka's Astro Boy in 1963 relied on limited animation, reused drawings, and other cost-saving techniques to make weekly television production financially viable.",
                },
                {
                    prompt: "Silk",
                    category: "Expensive",
                    explanation:
                        "Silk production originated in ancient China and was a labor-intensive, closely guarded craft. Its rarity and the difficulty of producing it made silk a valuable luxury commodity traded over long distances.",
                },
                {
                    prompt: "Sushi",
                    category: "Cheap",
                    explanation:
                        "Modern nigiri sushi became popular in Edo-period Japan as quick street food sold from stalls. It was prepared rapidly and eaten on the go, rather than being the expensive restaurant experience associated with sushi today.",
                },
                {
                    prompt: "Porcelain",
                    category: "Expensive",
                    explanation:
                        "Chinese porcelain was highly prized in overseas markets, particularly in Europe, where it was difficult to reproduce for centuries. Imported porcelain became a luxury possession among wealthy households.",
                },
                {
                    prompt: "Ramen",
                    category: "Cheap",
                    explanation:
                        "Ramen developed into an accessible, inexpensive meal in Japan, particularly through street stalls and small shops serving workers and urban residents. Its convenience and low cost helped make it widely popular.",
                },
                {
                    prompt: "Tea",
                    category: "Expensive",
                    explanation:
                        "When tea first became fashionable in Europe during the 17th century, it was an imported luxury. High import costs and taxation meant it was initially consumed primarily by wealthy households.",
                },
                {
                    prompt: "Pizza",
                    category: "Cheap",
                    explanation:
                        "Pizza developed as an inexpensive, filling food in Naples. It was sold by street vendors and eaten by working-class residents, long before becoming an internationally popular restaurant dish.",
                },
                {
                    prompt: "Chocolate",
                    category: "Expensive",
                    explanation:
                        "After chocolate reached Europe from the Americas, it was initially consumed as an expensive drink by wealthy and aristocratic households. Widespread, inexpensive chocolate products came much later with industrial production.",
                },
                {
                    prompt: "Denim jeans",
                    category: "Cheap",
                    explanation:
                        "Jeans developed as durable workwear for laborers, miners, and other workers. Their sturdy construction and practicality mattered far more than fashion or status.",
                },
                {
                    prompt: "Opera",
                    category: "Expensive",
                    explanation:
                        "Opera emerged in late Renaissance Italy in aristocratic court circles. Its elaborate productions, musicians, singers, costumes, and venues made it an expensive form of entertainment.",
                },
                {
                    prompt: "Manga",
                    category: "Cheap",
                    explanation:
                        "Modern mass-market manga grew through inexpensive printed magazines and books aimed at broad audiences. Affordable publishing helped make comics a widely accessible form of entertainment in Japan.",
                },
                {
                    prompt: "Automobiles",
                    category: "Expensive",
                    explanation:
                        "Early automobiles were costly, complex machines produced in small numbers. They were initially luxury purchases for wealthy owners before mass production made cars more affordable.",
                },
            ],
        },
    ]
}

export default day;