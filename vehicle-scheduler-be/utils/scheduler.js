module.exports = function(vehicles, maxHours) {
    let dp = Array.from({ length: vehicles.length + 1 }, () => Array(maxHours + 1).fill(0));

    for (let i = 1; i <= vehicles.length; i++) {
        let { Duration: w, Impact: val } = vehicles[i - 1];
        for (let j = 0; j <= maxHours; j++) {
            dp[i][j] = (w <= j) ? Math.max(dp[i - 1][j], dp[i - 1][j - w] + val) : dp[i - 1][j];
        }
    }

    let tasks = [];
    let w = maxHours;

    for (let i = vehicles.length; i > 0 && w > 0; i--) {
        if (dp[i][w] !== dp[i - 1][w]) {
            tasks.push(vehicles[i - 1].TaskID);
            w -= vehicles[i - 1].Duration;
        }
    }

    return { totalImpact: dp[vehicles.length][maxHours], tasks };
};