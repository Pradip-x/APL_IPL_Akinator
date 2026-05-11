export const IPL_TEAMS = [
  { code: "MI", name: "Mumbai Indians" },
  { code: "CSK", name: "Chennai Super Kings" },
  { code: "RCB", name: "Royal Challengers Bengaluru" },
  { code: "KKR", name: "Kolkata Knight Riders" },
  { code: "RR", name: "Rajasthan Royals" },
  { code: "SRH", name: "Sunrisers Hyderabad" },
  { code: "DC", name: "Delhi Capitals" },
  { code: "PBKS", name: "Punjab Kings" },
  { code: "GT", name: "Gujarat Titans" },
  { code: "LSG", name: "Lucknow Super Giants" },
  { code: "DC_LEGACY", name: "Deccan Chargers" },
  { code: "PWI", name: "Pune Warriors India" },
  { code: "RPS", name: "Rising Pune Supergiant" },
  { code: "GL", name: "Gujarat Lions" },
  { code: "KTK", name: "Kochi Tuskers Kerala" }
] as const;

export const MODERN_TEAM_CODES = IPL_TEAMS.slice(0, 10).map((team) => team.code);

