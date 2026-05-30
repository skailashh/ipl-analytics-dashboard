import { ALL_SEASONS } from '../data/constants.js';

export function filterSeasons(teamSeasonData, team, seasonRange) {
  const fromIdx = ALL_SEASONS.indexOf(seasonRange.from);
  const toIdx = ALL_SEASONS.indexOf(seasonRange.to);
  const validSeasons = ALL_SEASONS.slice(
    fromIdx >= 0 ? fromIdx : 0,
    toIdx >= 0 ? toIdx + 1 : ALL_SEASONS.length
  );
  const teamData = teamSeasonData[team] || {};
  const result = { wins:0, matches:0, home_wins:0, home_matches:0, away_wins:0, away_matches:0,
    toss_win_match_win:0, toss_win_matches:0, toss_loss_match_win:0, toss_loss_matches:0 };
  for (const s of validSeasons) {
    const d = teamData[s];
    if (!d) continue;
    result.wins += d.wins || 0;
    result.matches += d.matches || 0;
    result.home_wins += d.home_wins || 0;
    result.home_matches += d.home_matches || 0;
    result.away_wins += d.away_wins || 0;
    result.away_matches += d.away_matches || 0;
    result.toss_win_match_win += d.toss_win_match_win || 0;
    result.toss_win_matches += d.toss_win_matches || 0;
    result.toss_loss_match_win += d.toss_loss_match_win || 0;
    result.toss_loss_matches += d.toss_loss_matches || 0;
  }
  return result;
}

export function pct(wins, total) {
  if (!total) return '—';
  return ((wins / total) * 100).toFixed(1) + '%';
}

export function getSeasonTimeline(teamSeasonData, team) {
  const teamData = teamSeasonData[team] || {};
  return ALL_SEASONS
    .filter(s => teamData[s] && teamData[s].matches > 0)
    .map(s => ({ season: s, ...teamData[s] }));
}
