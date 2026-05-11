import { MODERN_TEAM_CODES, IPL_TEAMS } from "../constants/teams.js";
import type { QuestionDefinition } from "../types/game.js";

const makeQuestion = (
  id: number,
  key: string,
  text: string,
  rationale: string,
  kind: QuestionDefinition["kind"],
  tags: string[]
): QuestionDefinition => ({
  id: `question-${id.toString().padStart(3, "0")}`,
  key,
  text,
  rationale,
  kind,
  tags
});

const traitQuestions: QuestionDefinition[] = [
  makeQuestion(1, "trait-overseas", "Is your player overseas?", "Separates international stars from domestic candidates.", { type: "trait", trait: "overseas" }, ["origin"]),
  makeQuestion(2, "trait-captain", "Has your player captained an IPL side?", "Captains form a smaller high-signal subset.", { type: "trait", trait: "captain" }, ["leadership"]),
  makeQuestion(3, "trait-wicketkeeper", "Is your player primarily a wicketkeeper?", "Keeper-batters are easy to isolate.", { type: "trait", trait: "wicketkeeper" }, ["role"]),
  makeQuestion(4, "trait-all-rounder", "Is your player an all-rounder?", "All-rounders create a strong structural split.", { type: "trait", trait: "all_rounder" }, ["role"]),
  makeQuestion(5, "trait-fast-bowler", "Is your player mainly known as a fast bowler?", "Bowling-family separation is highly informative.", { type: "trait", trait: "fast_bowler" }, ["bowling"]),
  makeQuestion(6, "trait-spinner", "Is your player mainly known as a spinner?", "Spin specialists form a clear branch.", { type: "trait", trait: "spinner" }, ["bowling"]),
  makeQuestion(7, "trait-opener", "Does your player usually bat in the top two?", "Top-order role sharply narrows batters.", { type: "trait", trait: "opener" }, ["batting-position"]),
  makeQuestion(8, "trait-middle-order", "Is your player usually a middle-order batter?", "Middle-order anchors and finishers behave differently from openers.", { type: "trait", trait: "middle_order" }, ["batting-position"]),
  makeQuestion(9, "trait-finisher", "Is your player known as a finisher?", "Finishers are a distinct IPL archetype.", { type: "trait", trait: "finisher" }, ["batting-style"]),
  makeQuestion(10, "trait-anchor", "Is your player more of an anchor batter?", "Anchors separate from explosive hitters.", { type: "trait", trait: "anchor_batter" }, ["batting-style"]),
  makeQuestion(11, "trait-aggressive", "Is your player an aggressive batter?", "Attacking intent is useful across roles.", { type: "trait", trait: "aggressive_batter" }, ["batting-style"]),
  makeQuestion(12, "trait-explosive", "Is your player known for explosive power hitting?", "Power hitters cluster strongly.", { type: "trait", trait: "explosive_batter" }, ["batting-style"]),
  makeQuestion(13, "trait-left", "Is your player left-handed?", "Batting hand is a strong binary split.", { type: "trait", trait: "left_handed" }, ["batting-hand"]),
  makeQuestion(14, "trait-right", "Is your player right-handed?", "Useful when users think in batting hand first.", { type: "trait", trait: "right_handed" }, ["batting-hand"]),
  makeQuestion(15, "trait-current", "Is your player still active in recent IPL seasons?", "Current versus retired is a large early separator.", { type: "trait", trait: "current_player" }, ["era"]),
  makeQuestion(16, "trait-retired", "Has your player retired from IPL?", "Retired legends split from current stars.", { type: "trait", trait: "retired" }, ["era"]),
  makeQuestion(17, "trait-orange", "Has your player won the Orange Cap?", "Orange Cap winners are limited and memorable.", { type: "trait", trait: "orange_cap" }, ["achievement"]),
  makeQuestion(18, "trait-purple", "Has your player won the Purple Cap?", "Purple Cap winners isolate elite wicket-takers.", { type: "trait", trait: "purple_cap" }, ["achievement"]),
  makeQuestion(19, "trait-title", "Has your player won the IPL title?", "Title winners cover many eras but exclude several stars.", { type: "trait", trait: "title_winner" }, ["achievement"]),
  makeQuestion(20, "trait-playoff", "Is your player strongly associated with playoff or final performances?", "High-pressure performers carry strong narrative signal.", { type: "trait", trait: "playoff_performer" }, ["achievement"]),
  makeQuestion(21, "trait-clutch", "Is your player known as a clutch performer?", "Clutch identity is useful among stars with similar stats.", { type: "trait", trait: "clutch_player" }, ["achievement"]),
  makeQuestion(22, "trait-powerplay-bowler", "Is your player especially known for bowling in the powerplay?", "Powerplay specialists split pace attacks well.", { type: "trait", trait: "powerplay_bowler" }, ["bowling-phase"]),
  makeQuestion(23, "trait-death-bowler", "Is your player especially known for bowling at the death?", "Death specialists are a strong high-information subgroup.", { type: "trait", trait: "death_bowler" }, ["bowling-phase"]),
  makeQuestion(24, "trait-economical", "Is your player known for being economical with the ball?", "Economy bias helps distinguish control bowlers.", { type: "trait", trait: "economical_bowler" }, ["bowling-style"]),
  makeQuestion(25, "trait-yorker", "Is your player a yorker specialist?", "Yorker specialists are few and distinctive.", { type: "trait", trait: "yorker_specialist" }, ["bowling-style"]),
  makeQuestion(26, "trait-mystery", "Is your player known for mystery spin?", "Mystery spinners are a tiny and valuable cluster.", { type: "trait", trait: "mystery_spinner" }, ["bowling-style"]),
  makeQuestion(27, "trait-ipl-hundred", "Has your player scored an IPL hundred?", "IPL hundreds create a memorable high-signal branch.", { type: "trait", trait: "ipl_hundred" }, ["achievement"]),
  makeQuestion(28, "trait-left-arm-pacer", "Is your player a left-arm pace bowler?", "Left-arm seamers are scarce and useful to isolate.", { type: "trait", trait: "left_arm_pacer" }, ["bowling-style"]),
  makeQuestion(29, "trait-leg-spinner", "Is your player a leg-spinner or wrist-spinner?", "Leg-spin is a narrow bowling archetype.", { type: "trait", trait: "leg_spinner" }, ["bowling-style"]),
  makeQuestion(30, "trait-off-spinner", "Is your player an off-spinner?", "Off-spin helps split many all-rounders and bowlers.", { type: "trait", trait: "off_spinner" }, ["bowling-style"])
];

const teamQuestions = [...MODERN_TEAM_CODES, "DC_LEGACY", "PWI", "RPS", "GL", "KTK"].map((teamCode, index) => {
  const team = IPL_TEAMS.find((entry) => entry.code === teamCode);
  return makeQuestion(
    31 + index,
    `team-${teamCode.toLowerCase()}`,
    `Has your player represented ${team?.name ?? teamCode} in the IPL?`,
    "Franchise history is one of the cleanest objective separators.",
    { type: "team", teamCode },
    ["franchise"]
  );
});

const nationalityQuestions = [
  "India",
  "Australia",
  "South Africa",
  "West Indies",
  "England",
  "New Zealand",
  "Sri Lanka",
  "Afghanistan"
].map((nationality, index) =>
  makeQuestion(
    46 + index,
    `nationality-${nationality.toLowerCase().replace(/\s+/g, "-")}`,
    `Is your player from ${nationality}?`,
    "Nationality sharply segments the candidate pool.",
    { type: "nationality", nationality },
    ["origin"]
  )
);

const roleQuestions = [
  makeQuestion(54, "role-batter", "Is your player primarily a batter?", "Primary role distinguishes top-order and specialist batting names.", { type: "role", role: "batter" }, ["role"]),
  makeQuestion(55, "role-bowler", "Is your player primarily a bowler?", "Bowling specialists form a clean branch.", { type: "role", role: "bowler" }, ["role"]),
  makeQuestion(56, "role-all-rounder", "Is your player primarily classified as an all-rounder?", "Primary all-rounders are a distinct group.", { type: "role", role: "all-rounder" }, ["role"]),
  makeQuestion(57, "role-keeper-batter", "Is your player a wicketkeeper-batter by role?", "Keeper-batter role is compact and memorable.", { type: "role", role: "wicketkeeper-batter" }, ["role"])
];

const styleQuestions = [
  makeQuestion(58, "batting-left", "Does your player bat left-handed?", "Alternative framing for batting hand helps user recall.", { type: "battingHand", hand: "left" }, ["batting-hand"]),
  makeQuestion(59, "batting-right", "Does your player bat right-handed?", "Alternative framing for batting hand helps user recall.", { type: "battingHand", hand: "right" }, ["batting-hand"]),
  makeQuestion(60, "bowling-pace", "Is your player associated with pace bowling?", "Separates seamers from spin bowlers and pure batters.", { type: "bowlingFamily", family: "pace" }, ["bowling"]),
  makeQuestion(61, "bowling-spin", "Is your player associated with spin bowling?", "Separates spinners from seamers and pure batters.", { type: "bowlingFamily", family: "spin" }, ["bowling"]),
  makeQuestion(62, "style-legbreak", "Does your player bowl leg-spin or googlies?", "Useful for wrist-spinners and spin all-rounders.", { type: "bowlingStyleIncludes", value: "legbreak" }, ["bowling-style"]),
  makeQuestion(63, "style-offbreak", "Does your player bowl off-spin?", "Targets off-spinners and off-spin all-rounders.", { type: "bowlingStyleIncludes", value: "offbreak" }, ["bowling-style"]),
  makeQuestion(64, "style-orthodox", "Does your player bowl left-arm orthodox spin?", "Isolates left-arm finger spinners.", { type: "bowlingStyleIncludes", value: "orthodox" }, ["bowling-style"]),
  makeQuestion(65, "style-fast", "Does your player bowl right-arm fast or fast-medium?", "Distinguishes a large but specific pace subgroup.", { type: "bowlingStyleIncludes", value: "fast" }, ["bowling-style"])
];

const statQuestions = [
  makeQuestion(66, "stat-runs-3000", "Has your player scored at least 3,000 IPL runs?", "Large run totals split elite long-term batters.", { type: "statGte", field: "runs", value: 3000 }, ["stats"]),
  makeQuestion(67, "stat-runs-5000", "Has your player scored at least 5,000 IPL runs?", "Very high run totals isolate the top run-scorers.", { type: "statGte", field: "runs", value: 5000 }, ["stats"]),
  makeQuestion(68, "stat-runs-6500", "Has your player crossed 6,500 IPL runs?", "Only the biggest legends cross this mark.", { type: "statGte", field: "runs", value: 6500 }, ["stats"]),
  makeQuestion(69, "stat-wickets-75", "Has your player taken at least 75 IPL wickets?", "Mid-to-high wicket totals separate regular bowlers.", { type: "statGte", field: "wickets", value: 75 }, ["stats"]),
  makeQuestion(70, "stat-wickets-125", "Has your player taken at least 125 IPL wickets?", "High wicket thresholds isolate premier bowlers.", { type: "statGte", field: "wickets", value: 125 }, ["stats"]),
  makeQuestion(71, "stat-wickets-175", "Has your player taken at least 175 IPL wickets?", "Only the elite wicket-takers remain here.", { type: "statGte", field: "wickets", value: 175 }, ["stats"]),
  makeQuestion(72, "stat-titles-2", "Has your player won at least two IPL titles?", "Repeated title winners form a strong subgroup.", { type: "statGte", field: "titles", value: 2 }, ["stats"]),
  makeQuestion(73, "stat-titles-4", "Has your player won at least four IPL titles?", "Dynasty players become easy to isolate.", { type: "statGte", field: "titles", value: 4 }, ["stats"]),
  makeQuestion(74, "stat-hundreds-1", "Has your player scored at least one IPL hundred?", "Alternative stat framing for big batting landmarks.", { type: "statGte", field: "hundreds", value: 1 }, ["stats"]),
  makeQuestion(75, "stat-hundreds-3", "Has your player scored at least three IPL hundreds?", "Multiple ipl hundreds isolate elite top-order hitters.", { type: "statGte", field: "hundreds", value: 3 }, ["stats"]),
  makeQuestion(76, "stat-orangecaps-1", "Has your player won at least one Orange Cap?", "Winner-level season marker for batters.", { type: "statGte", field: "orangeCaps", value: 1 }, ["stats"]),
  makeQuestion(77, "stat-purplecaps-1", "Has your player won at least one Purple Cap?", "Winner-level season marker for bowlers.", { type: "statGte", field: "purpleCaps", value: 1 }, ["stats"]),
  makeQuestion(78, "stat-orangecaps-2", "Has your player won multiple Orange Caps?", "Multiple Orange Caps are extremely distinctive.", { type: "statGte", field: "orangeCaps", value: 2 }, ["stats"]),
  makeQuestion(79, "stat-purplecaps-2", "Has your player won multiple Purple Caps?", "Multiple Purple Caps isolate rare repeat leaders.", { type: "statGte", field: "purpleCaps", value: 2 }, ["stats"]),
  makeQuestion(80, "stat-runs-2000", "Has your player scored at least 2,000 IPL runs?", "Separates established batters from newer or bowling-heavy names.", { type: "statGte", field: "runs", value: 2000 }, ["stats"]),
  makeQuestion(81, "stat-wickets-100", "Has your player taken at least 100 IPL wickets?", "Century of wickets is a strong bowling marker.", { type: "statGte", field: "wickets", value: 100 }, ["stats"])
];

const eraQuestions = [
  makeQuestion(82, "era-start-2008", "Did your player debut in the IPL's first season era?", "Early-era veterans split from modern entrants.", { type: "activeFromLte", year: 2008 }, ["era"]),
  makeQuestion(83, "era-start-2012", "Did your player arrive before the 2013 season?", "Useful for separating long-tenure stars.", { type: "activeFromLte", year: 2012 }, ["era"]),
  makeQuestion(84, "era-start-2016", "Did your player debut before 2017?", "Separates established names from recent era players.", { type: "activeFromLte", year: 2016 }, ["era"]),
  makeQuestion(85, "era-start-2020", "Did your player debut before 2021?", "Useful for distinguishing newer breakout names.", { type: "activeFromLte", year: 2020 }, ["era"]),
  makeQuestion(86, "era-end-2026", "Is your player still active through the 2026 season window?", "Current contenders versus completed careers.", { type: "activeToGte", year: 2026 }, ["era"]),
  makeQuestion(87, "era-end-2023", "Was your player still active after 2023?", "Recent activity is a strong late-session differentiator.", { type: "activeToGte", year: 2023 }, ["era"]),
  makeQuestion(88, "era-end-2020", "Was your player still active after 2020?", "Helps separate older legends from modern names.", { type: "activeToGte", year: 2020 }, ["era"]),
  makeQuestion(89, "era-end-2018", "Did your player continue beyond 2018?", "Useful for older stars with overlapping traits.", { type: "activeToGte", year: 2018 }, ["era"]),
  makeQuestion(90, "era-end-2015", "Did your player continue beyond 2015?", "Separates short early-era careers from long ones.", { type: "activeToGte", year: 2015 }, ["era"]),
  makeQuestion(91, "era-start-2018", "Did your player debut before 2019?", "Cuts between mid-era and very recent players.", { type: "activeFromLte", year: 2018 }, ["era"])
];

const achievementQuestions = [
  makeQuestion(92, "achievement-title-captain", "Is your player famous for captaining an IPL title win?", "Title-winning captains are a very small set.", { type: "achievementIncludes", value: "captain" }, ["achievement"]),
  makeQuestion(93, "achievement-century-machine", "Is your player strongly associated with IPL centuries?", "Century-heavy reputations isolate elite top-order hitters.", { type: "achievementIncludes", value: "century" }, ["achievement"]),
  makeQuestion(94, "achievement-final-hero", "Is your player remembered for a final or playoff heroics?", "Memorable knockout performances are highly discriminative.", { type: "achievementIncludes", value: "final" }, ["achievement"]),
  makeQuestion(95, "achievement-death-overs", "Is your player famous for death-overs excellence?", "Death-overs specialists are unusually distinctive.", { type: "achievementIncludes", value: "death" }, ["achievement"]),
  makeQuestion(96, "achievement-swing", "Is your player known for swing bowling?", "Swing specialists cluster tightly.", { type: "achievementIncludes", value: "swing" }, ["achievement"]),
  makeQuestion(97, "achievement-legend", "Is your player considered a franchise legend?", "Strongly narrows stars with legacy status.", { type: "achievementIncludes", value: "legend" }, ["achievement"]),
  makeQuestion(98, "achievement-left-handed-opener", "Is your player widely known as a left-handed opener?", "Useful for several iconic top-order players.", { type: "achievementIncludes", value: "left-handed opener" }, ["achievement"]),
  makeQuestion(99, "achievement-mystery-spin", "Is your player widely identified with mystery spin?", "Narrative framing of the same skill helps ambiguity handling.", { type: "achievementIncludes", value: "mystery spin" }, ["achievement"]),
  makeQuestion(100, "achievement-finisher", "Is your player famous for finishing chases or innings?", "Finisher identity is extremely memorable for users.", { type: "achievementIncludes", value: "finisher" }, ["achievement"])
];

export const questionBank: QuestionDefinition[] = [
  ...traitQuestions,
  ...teamQuestions,
  ...nationalityQuestions,
  ...roleQuestions,
  ...styleQuestions,
  ...statQuestions,
  ...eraQuestions,
  ...achievementQuestions
];

