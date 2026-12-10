
import type { DailySet } from "@/data/days/days";

// Uma Musume in-game character images
import daiwaScarlet from "../../public/images/2026-12-03/uma-musume/daiwa-scarlet.jpg";
import goldShip from "../../public/images/2026-12-03/uma-musume/gold-ship.jpg";
import specialWeek from "../../public/images/2026-12-03/uma-musume/special-week.jpg";
import silenceSuzuka from "../../public/images/2026-12-03/uma-musume/silence-suzuka.jpg";
import tokaiTeio from "../../public/images/2026-12-03/uma-musume/tokai-teio.jpg";
import mejiroMcQueen from "../../public/images/2026-12-03/uma-musume/mejiro-mcqueen.jpg";
import riceShower from "../../public/images/2026-12-03/uma-musume/rice-shower.jpg";
import oguriCap from "../../public/images/2026-12-03/uma-musume/oguri-cap.jpg";
import vodka from "../../public/images/2026-12-03/uma-musume/vodka.jpg";
import haruUrara from "../../public/images/2026-12-03/uma-musume/haru-urara.jpg";

// Real-life racehorse photographs
import daiwaScarletHorse from "../../public/images/2026-12-03/uma-musume/daiwa-scarlet-horse.jpg";
import goldShipHorse from "../../public/images/2026-12-03/uma-musume/gold-ship-horse.jpg";
import specialWeekHorse from "../../public/images/2026-12-03/uma-musume/special-week-horse.jpg";
import silenceSuzukaHorse from "../../public/images/2026-12-03/uma-musume/silence-suzuka-horse.jpg";
import tokaiTeioHorse from "../../public/images/2026-12-03/uma-musume/tokai-teio-horse.jpg";
import mejiroMcQueenHorse from "../../public/images/2026-12-03/uma-musume/mejiro-mcqueen-horse.jpg";
import riceShowerHorse from "../../public/images/2026-12-03/uma-musume/rice-shower-horse.jpg";
import oguriCapHorse from "../../public/images/2026-12-03/uma-musume/oguri-cap-horse.jpg";
import vodkaHorse from "../../public/images/2026-12-03/uma-musume/vodka-horse.jpg";
import haruUraraHorse from "../../public/images/2026-12-03/uma-musume/haru-urara-horse.jpg";

// Military leader explanation images
import odaNobunaga from "../../public/images/2026-12-03/military-leaders/oda-nobunaga.jpg";
import hannibalBarca from "../../public/images/2026-12-03/military-leaders/hannibal-barca.jpg";
import yiSunSin from "../../public/images/2026-12-03/military-leaders/yi-sun-sin.jpg";
import subutai from "../../public/images/2026-12-03/military-leaders/subutai.jpg";
import erwinRommel from "../../public/images/2026-12-03/military-leaders/erwin-rommel.jpg";
import georgyZhukov from "../../public/images/2026-12-03/military-leaders/georgy-zhukov.jpg";
import matiasTorres from "../../public/images/2026-12-03/military-leaders/matias-torres.jpg";
import mitthrawnnuruodo from "../../public/images/2026-12-03/military-leaders/thrawn.jpg";
import princeMaximilian from "../../public/images/2026-12-03/military-leaders/prince-maximilian.jpg";
import kurtz from "../../public/images/2026-12-03/military-leaders/kurtz.jpg";
import edelgard from "../../public/images/2026-12-03/military-leaders/edelgard.jpg";
import armitageHux from "../../public/images/2026-12-03/military-leaders/armitage-hux.jpg"

const day: DailySet = {
    date: "2026-12-03",
    orbs: [
        {
            id: "japanese-terms",
            title: "Japanese Terms",
            category: "language",
            type: "matching",
            instructions: "Match each Japanese term to its meaning.",
            thresholds: [2, 5, 9],
            promptLabel: "Term",
            answerLabel: "Meaning",
            questions: [
                {
                    prompt: "Shogun",
                    answer: { text: "Military ruler of Japan" },
                    explanation: "Although the emperor remained the symbolic sovereign, shoguns held the country's real political and military power for much of Japanese history.",
                },
                {
                    prompt: "Samurai",
                    answer: { text: "Member of Japan's historical warrior class" },
                    explanation: "Samurai weren't just warriors; many served as administrators, scholars, and officials. Their role changed considerably over Japan's long feudal period.",
                },
                {
                    prompt: "Ashigaru",
                    answer: { text: "Foot soldiers in historical Japanese armies" },
                    explanation: "Often recruited from the peasantry, ashigaru became increasingly important as large armies and mass infantry warfare transformed Japan.",
                },
                {
                    prompt: "Yumi",
                    answer: { text: "Traditional Japanese bow" },
                    explanation: "The yumi is unusually tall and asymmetrical, with its grip positioned below the center. It remains central to the martial art of kyudo.",
                },
                {
                    prompt: "Kamikaze",
                    answer: { text: "Divine wind" },
                    explanation: "The name originally referred to typhoons believed to have protected Japan from Mongol invasions in the 13th century. It later became associated with Japanese suicide pilots in World War II.",
                },
                {
                    prompt: "Yakuza",
                    answer: { text: "Japanese organized crime syndicates" },
                    explanation: "Yakuza is a widely used label for Japanese organized crime groups, but it can carry derogatory or stigmatizing connotations. Some groups and members have preferred the term gokudō, meaning roughly 'the extreme path' or 'the way of the underworld.' The distinction reflects how these groups have sometimes described themselves versus how they are viewed by the public.",
                },
                {
                    prompt: "Karaoke",
                    answer: { text: "Singing along to recorded instrumental music" },
                    explanation: "The word combines kara (empty) and oke, a shortened form of orchestra. Karaoke originated in Japan and became a worldwide entertainment phenomenon.",
                },
                {
                    prompt: "Tsunami",
                    answer: { text: "Large ocean wave caused by displacement of water" },
                    explanation: "The Japanese word literally means 'harbor wave.' Tsunamis are usually caused by underwater earthquakes, not ordinary storms.",
                },
                {
                    prompt: "Kaizen",
                    answer: { text: "Continuous improvement" },
                    explanation: "Kaizen became especially influential in Japanese manufacturing, where workers at every level are encouraged to identify small, ongoing improvements.",
                },
                {
                    prompt: "Yubitsume",
                    answer: { text: "Ritual finger amputation as an act of apology or atonement" },
                    explanation: "Associated with yakuza culture, yubitsume traditionally involved cutting off part of the little finger and presenting it to one's superior as an apology or expression of submission.  Today, it has fallen out of favor, as with many obvious signs of ties to the yakuza.",
                },
            ],
        },
        {
            id: "military-leaders-i",
            title: "Military Leaders",
            category: "science",
            type: "categorization",
            instructions: "Identify whether each military leader is real or fictional. Every fictional military leader comes from a piece of media.",
            thresholds: [3, 6, 10],
            categories: ["Real", "Fictional"],
            questions: [
                {
                    prompt: "Oda Nobunaga",
                    category: "Real",
                    explanation: "A powerful Japanese daimyo who sought to unify Japan during the Sengoku period. His military campaigns dramatically changed the political landscape of Japan.",
                    explanationImage: { src: odaNobunaga, alt: "" },
                },
                {
                    prompt: "Hannibal Barca",
                    category: "Real",
                    explanation: "A Carthaginian general famous for leading his army across the Alps to invade Roman Italy during the Second Punic War.",
                    explanationImage: { src: hannibalBarca, alt: "" },
                },
                {
                    prompt: "Yi Sun-sin",
                    category: "Real",
                    explanation: "A Korean admiral of the Joseon dynasty celebrated for his victories against Japanese naval forces during the Imjin War.",
                    explanationImage: { src: yiSunSin, alt: "" },
                },
                {
                    prompt: "Subutai",
                    category: "Real",
                    explanation: "A Mongol general and chief strategist under Genghis Khan and Ögedei Khan, responsible for campaigns spanning much of Eurasia.",
                    explanationImage: { src: subutai, alt: "" },
                },
                {
                    prompt: "Erwin Rommel",
                    category: "Real",
                    explanation: "A German field marshal during World War II, known for commanding Axis forces in North Africa and earning the nickname 'Desert Fox.'",
                    explanationImage: { src: erwinRommel, alt: "" },
                },
                {
                    prompt: "Georgy Zhukov",
                    category: "Real",
                    explanation: "A Soviet marshal who played a major role in several decisive World War II campaigns, including the defense of Moscow and the capture of Berlin.",
                    explanationImage: { src: georgyZhukov, alt: "" },
                },
                {
                    prompt: "Matias Torres",
                    category: "Fictional",
                    explanation: "An Erusean naval admiral from Ace Combat 7: Skies Unknown who commands the submarine Alicorn.",
                    explanationImage: { src: matiasTorres, alt: "" },
                },
                {
                    prompt: "Mitth'raw'nuruodo",
                    category: "Fictional",
                    explanation: "A Chiss military officer from Star Wars who serves the Galactic Empire. Better known by the name Thrawn, he is renowned for his strategic brilliance and his study of enemy cultures and art.",
                    explanationImage: { src: mitthrawnnuruodo, alt: "" },
                },
                {
                    prompt: "Walter Kurtz",
                    category: "Fictional",
                    explanation: "A U.S. Army colonel in Apocalypse Now whose growing disillusionment with the military establishment leads him to establish his own brutal fiefdom in Cambodia.",
                    explanationImage: { src: kurtz, alt: "" },
                },
                {
                    prompt: "Maximilian Gaius Von Reginrave",
                    category: "Fictional",
                    explanation: "The crown prince of the East Europan Imperial Alliance in Valkyria Chronicles. He leads the Empire's invasion of Gallia, directing its military campaigns through a combination of political ambition and strategic maneuvering.",
                    explanationImage: { src: princeMaximilian, alt: "" },
                },
                {
                    prompt: "Edelgard von Hresvelg",
                    category: "Fictional",
                    explanation: "The emperor of the Adrestian Empire in Fire Emblem: Three Houses. She leads the Imperial forces in a war to reshape Fódlan's political and religious order.",
                    explanationImage: { src: edelgard, alt: "" },
                },
                {
                    prompt: "Armitage Hux",
                    category: "Fictional",
                    explanation: "A high-ranking First Order military commander in the Star Wars sequel trilogy. He oversees its armed forces and serves as one of the regime's principal leaders.",
                    explanationImage: { src: armitageHux, alt: "" },
                },
            ],
        },
        {
            id: "buddhist-countries-i",
            title: "Buddhist Practitioners",
            category: "geography",
            type: "free-response",
            instructions: "Identify the countries that have the largest Buddhist populations by proportion. Top 20 don't cost a heart. Data taken from the 2026 World Population Review.",
            thresholds: [2, 5, 9],
            prompt: "",
            answers: [
                {
                    text: "Cambodia",
                    explanation: "97.09%",
                },
                {
                    text: "Thailand",
                    explanation: "94.39%",
                },
                {
                    text: "Myanmar",
                    aliases: ["Burma"],
                    explanation: "89.05%",
                },
                {
                    text: "Bhutan",
                    explanation: "74.73%",
                },
                {
                    text: "Sri Lanka",
                    explanation: "69.59%",
                },
                {
                    text: "Laos",
                    aliases: ["Lao PDR", "Laos"],
                    explanation: "64.16%",
                },
                {
                    text: "Mongolia",
                    explanation: "51.13%",
                },
                {
                    text: "Japan",
                    explanation: "37.2%",
                },
                {
                    text: "Singapore",
                    explanation: "30.8%",
                },
                {
                    text: "Vietnam",
                    aliases: ["Viet Nam"],
                    explanation: "23.02%",
                },
            ],
            safeAnswers: [
                {
                    text: "Macau",
                    aliases: ["Macao"],
                    explanation: "19.55%",
                },
                {
                    text: "Taiwan",
                    explanation: "19.18%",
                },
                {
                    text: "South Korea",
                    aliases: ["Republic of Korea", "Korea"],
                    explanation: "19%",
                },
                {
                    text: "Malaysia",
                    explanation: "18.87%",
                },
                {
                    text: "Hong Kong",
                    explanation: "8.41%",
                },
                {
                    text: "Nepal",
                    explanation: "8.2%",
                },
                {
                    text: "Brunei",
                    aliases: ["Brunei Darussalam"],
                    explanation: "6.29%",
                },
                {
                    text: "China",
                    explanation: "3.74%",
                },
                {
                    text: "Australia",
                    explanation: "2.61%",
                },
                {
                    text: "Canada",
                    explanation: "1.73%",
                },
            ],
        },
        {
            id: "uma-musume-i",
            title: "Pretty Derby",
            category: "pop-culture",
            type: "matching",
            instructions: "Match each umamusume to her real-life counterpart.",
            thresholds: [2, 5, 9],
            promptLabel: "Umamusume",
            answerLabel: "Racehorse",
            questions: [
                {
                    promptImage: { src: daiwaScarlet, alt: "" },
                    answerImage: { src: daiwaScarletHorse, alt: "" },
                    explanation:
                        "Her four-pearl tiara represents her four G1 victories. The white cuffs and boots with blue stripes reference the bandages her real-life counterpart wore while racing. Her elegant, polished outfit also contrasts with Vodka, her real-life rival's, cooler, more rebellious style.",
                },
                {
                    promptImage: { src: goldShip, alt: "" },
                    answerImage: { src: goldShipHorse, alt: "" },
                    explanation:
                        "Her silver-gray hair reflects her real-life counterpart's gray coat. The red-and-white colors of her outfit come from the horse's jockey silks, while the white bands on her arms echo the silks' sleeve bands. The six gold buttons represent her six G1 victories, and the anchor emblem on her leg strap is a reference to her name.",
                },
                {
                    promptImage: { src: specialWeek, alt: "" },
                    answerImage: { src: specialWeekHorse, alt: "" },
                    explanation:
                        "The white streak in her bangs represents the broad white blaze running down the real horse's face. Her purple eyes and hair ornaments reference the purple mask he wore while racing. The four-leaf clovers on her outfit represent his four G1 victories.",
                },
                {
                    promptImage: { src: silenceSuzuka, alt: "" },
                    answerImage: { src: silenceSuzukaHorse, alt: "" },
                    explanation:
                        "Her reddish hair reflects the real horse's chestnut coat, while her green ear coverings and accessories reference his green racing mask. Her headband and other hair accessories incorporate details of his racing hood and bridle. Her mismatched shoes represent his differently colored hind hooves.",
                },
                {
                    promptImage: { src: tokaiTeio, alt: "" },
                    answerImage: { src: tokaiTeioHorse, alt: "" },
                    explanation:
                        "Her reddish-brown hair reflects the real horse's bay coat, and the white strand in her hair represents the small white star on his forehead. Her cape echoes the racing outfit of her real-life counterpart's father, Symboli Rudolf. The zigzag on her sash references her jockey's white-and-blue silks, while its four buttons represent her four G1 victories.",
                },
                {
                    promptImage: { src: mejiroMcQueen, alt: "" },
                    answerImage: { src: mejiroMcQueenHorse, alt: "" },
                    explanation:
                        "Her black-and-white outfit represents her real-life counterpart's gray coat, which became increasingly white with age. The teal in her socks references the teal sleeves of his jockey silks."
                },
                {
                    promptImage: { src: riceShower, alt: "" },
                    answerImage: { src: riceShowerHorse, alt: "" },
                    explanation:
                        "Her dagger references her real-life counterpart's nickname, 'the Assassin,' earned by defeating heavily favored rivals. The brown dagger holster echoes the brown sash in his jockey silks, whose blue-and-red colors are also reflected in her outfit. The blue roses on her hat symbolize the hope that she might be recognized as a hero rather than feared as a spoiler.",
                },
                {
                    promptImage: { src: oguriCap, alt: "" },
                    answerImage: { src: oguriCapHorse, alt: "" },
                    explanation:
                        "Her yellow diamond hair ornament and crown-like motif reference the gold diamond pattern on her real-life counterpart's jockey silks. The star at her collar represents the 'Star of Kasamatsu,' a reference to the regional racecourse where he first became famous before moving to Japan's central racing circuit.",
                },
                {
                    promptImage: { src: vodka, alt: "" },
                    answerImage: { src: vodkaHorse, alt: "" },
                    explanation:
                        "The yellow-and-blue colors and diagonal patterns throughout her outfit come from her real-life counterpart's jockey silks. Her biker-inspired look reflects the coolness of a mare who defeated male horses in the Japanese Derby. Her facial hair streak represents the real horse's white blaze.  Her cooler, more rebellious style also contrasts with Daiwa Scarlet, her real-life rival's, elegant and polished style.",
                },
                {
                    promptImage: { src: haruUrara, alt: "" },
                    answerImage: { src: haruUraraHorse, alt: "" },
                    explanation:
                        "Her pink-and-white color scheme comes from the mask worn by her real-life counterpart, which also had red-trimmed ear coverings and Hello Kitty decorations. Her headband and ear covers reproduce those details, while the striped socks reference the pink-and-white bands on the horse's legs. The bandages on her outfit represent her determination to keep racing despite repeated losses and setbacks.",
                },
            ],
        },
    ],
};

export default day;
