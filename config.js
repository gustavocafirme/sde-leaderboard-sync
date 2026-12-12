const path = require('path');

// Base directory for game tracking data files
const trackingDir = process.env.GAME_TRACKING_DIR || path.join(__dirname, 'UserData', 'LeaderboardTracking');

// Prestige Points table indexed by global rank (1 to 30). Ranks above 30 yield 0 points.
const prestigePointsTable = [
    0,      // Rank 0 (placeholder)
    200,    // Rank 1
    80,     // Rank 2
    40,     // Rank 3
    17.5,   // Rank 4
    10,     // Rank 5
    6.03405,// Rank 6
    4.01347,// Rank 7
    2.6991, // Rank 8
    1.74275,// Rank 9
    1,      // Rank 10
    0.25,   // Rank 11
    0.1851, // Rank 12
    0.14735,// Rank 13
    0.12065,// Rank 14
    0.1,    // Rank 15
    0.0804945,// Rank 16
    0.0677662,// Rank 17
    0.0580885,// Rank 18
    0.050189, // Rank 19
    0.0434676,// Rank 20
    0.0375905,// Rank 21
    0.0323509,// Rank 22
    0.0276117,// Rank 23
    0.0232766,// Rank 24
    0.0192757,// Rank 25
    0.0155558,// Rank 26
    0.0120763,// Rank 27
    0.0088047,// Rank 28
    0.0057151,// Rank 29
    0.0027861 // Rank 30
];

module.exports = {
    trackingDir,
    totalTracks: 75,
    scorePowerFactor: 2,
    scoreWDecayFactor: 0.96,
    ssrWFinalPowerPass: 1.5,
    countryContributionFactor: 0.60,
    prestigePointsTable
};