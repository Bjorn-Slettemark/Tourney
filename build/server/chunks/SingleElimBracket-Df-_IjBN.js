import { a8 as attr, a7 as ensure_array_like, aa as stringify, a9 as attr_class } from './index2-Czpw-q62.js';
import { f as escape_html } from './context-hBREqJvE.js';

const MATCH_WIDTH = 180;
const MATCH_HEIGHT = 70;
const HORIZONTAL_GAP = 50;
const VERTICAL_GAP = 20;
const PADDING = 20;
function calculateSingleElimLayout(matches) {
  if (matches.length === 0) {
    return { positions: [], width: 0, height: 0, rounds: 0 };
  }
  const roundMatches = /* @__PURE__ */ new Map();
  let maxRound = 0;
  for (const match of matches) {
    if (!roundMatches.has(match.round)) {
      roundMatches.set(match.round, []);
    }
    roundMatches.get(match.round).push(match);
    maxRound = Math.max(maxRound, match.round);
  }
  const positions = [];
  for (let round = 1; round <= maxRound; round++) {
    const roundMatchList = roundMatches.get(round) || [];
    const matchesInRound = roundMatchList.length;
    const totalHeight = matchesInRound * MATCH_HEIGHT + (matchesInRound - 1) * VERTICAL_GAP;
    const roundHeight = Math.pow(2, round - 1) * (MATCH_HEIGHT + VERTICAL_GAP) - VERTICAL_GAP;
    const effectiveHeight = Math.max(totalHeight, roundHeight);
    const spacing = matchesInRound > 1 ? effectiveHeight / matchesInRound : 0;
    for (let i = 0; i < matchesInRound; i++) {
      const match = roundMatchList[i];
      const x = PADDING + (round - 1) * (MATCH_WIDTH + HORIZONTAL_GAP);
      const baseY = PADDING;
      const matchSpacing = spacing || MATCH_HEIGHT + VERTICAL_GAP;
      const roundOffset = round > 1 ? (Math.pow(2, round - 1) - 1) * ((MATCH_HEIGHT + VERTICAL_GAP) / 2) : 0;
      const y = baseY + roundOffset + i * matchSpacing * Math.pow(2, round - 1);
      positions.push({
        match,
        x,
        y,
        width: MATCH_WIDTH,
        height: MATCH_HEIGHT,
        round
      });
    }
  }
  const width = PADDING * 2 + maxRound * MATCH_WIDTH + (maxRound - 1) * HORIZONTAL_GAP;
  const maxY = Math.max(...positions.map((p) => p.y + p.height));
  const height = maxY + PADDING;
  return { positions, width, height, rounds: maxRound };
}
function getConnectorPath(fromPos, toPos) {
  const fromX = fromPos.x + fromPos.width;
  const fromY = fromPos.y + fromPos.height / 2;
  const toX = toPos.x;
  const toY = toPos.y + toPos.height / 2;
  const midX = (fromX + toX) / 2;
  return `M ${fromX} ${fromY} H ${midX} V ${toY} H ${toX}`;
}
function getRoundName(round, totalRounds) {
  const roundsFromEnd = totalRounds - round;
  switch (roundsFromEnd) {
    case 0:
      return "Final";
    case 1:
      return "Semi-Final";
    case 2:
      return "Quarter-Final";
    default:
      return `Round ${round}`;
  }
}
function MatchCard($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      match,
      width = 180,
      height = 70,
      showStation = false
    } = $$props;
    const isComplete = match.status === "completed";
    const isLive = match.status === "in_progress";
    match.status === "ready";
    $$renderer2.push(`<g class="match-card cursor-pointer svelte-lv5h0w"><rect${attr("width", width)}${attr("height", height)} rx="8"${attr_class("fill-surface stroke-slate-600 svelte-lv5h0w", void 0, { "stroke-live": isLive, "stroke-completed": isComplete })}${attr("stroke-width", isLive ? 2 : 1)}></rect><g transform="translate(8, 8)">`);
    if (match.team1_name) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<text${attr_class("fill-text-primary text-xs", void 0, { "font-bold": match.winner_id === match.team1_id })}>`);
      if (match.team1_seed) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<tspan class="fill-text-muted">${escape_html(match.team1_seed)}.</tspan>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--> ${escape_html(match.team1_name)}</text>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<text class="fill-text-muted text-xs italic">TBD</text>`);
    }
    $$renderer2.push(`<!--]--></g>`);
    if (isComplete || isLive) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<text${attr("x", width - 30)} y="18" class="fill-text-primary text-xs text-right">${escape_html(match.score_team1)}</text>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--><line x1="8"${attr("y1", height / 2)}${attr("x2", width - 8)}${attr("y2", height / 2)} class="stroke-slate-600"></line><g${attr("transform", `translate(8, ${stringify(height - 12)})`)}>`);
    if (match.team2_name) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<text${attr_class("fill-text-primary text-xs", void 0, { "font-bold": match.winner_id === match.team2_id })}>`);
      if (match.team2_seed) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<tspan class="fill-text-muted">${escape_html(match.team2_seed)}.</tspan>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--> ${escape_html(match.team2_name)}</text>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<text class="fill-text-muted text-xs italic">TBD</text>`);
    }
    $$renderer2.push(`<!--]--></g>`);
    if (isComplete || isLive) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<text${attr("x", width - 30)}${attr("y", height - 12)} class="fill-text-primary text-xs text-right">${escape_html(match.score_team2)}</text>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
    if (isLive) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<circle${attr("cx", width - 12)}${attr("cy", height / 2)} r="4" class="fill-live animate-pulse"></circle>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
    if (showStation && match.station_name) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<text${attr("x", width / 2)}${attr("y", height + 14)} text-anchor="middle" class="fill-text-muted text-xs">${escape_html(match.station_name)}</text>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></g>`);
  });
}
function SingleElimBracket($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { matches, onMatchClick, showStations = false } = $$props;
    const layout = calculateSingleElimLayout(matches);
    const nextMatchPositions = () => {
      const lookup = /* @__PURE__ */ new Map();
      for (const pos of layout.positions) {
        lookup.set(pos.match.id, pos);
      }
      return lookup;
    };
    if (matches.length === 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="text-center py-12 text-text-muted"><p>No bracket generated yet</p></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div class="overflow-auto"><svg${attr("width", layout.width)}${attr("height", layout.height + 40)} class="min-w-full"><!--[-->`);
      const each_array = ensure_array_like(Array.from({ length: layout.rounds }, (_, i) => i + 1));
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let round = each_array[$$index];
        $$renderer2.push(`<text${attr("x", 20 + (round - 1) * 230 + 90)} y="16" text-anchor="middle" class="fill-text-muted text-sm font-medium">${escape_html(getRoundName(round, layout.rounds))}</text>`);
      }
      $$renderer2.push(`<!--]--><g transform="translate(0, 30)"><!--[-->`);
      const each_array_1 = ensure_array_like(layout.positions);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let pos = each_array_1[$$index_1];
        if (pos.match.next_match_id) {
          $$renderer2.push("<!--[-->");
          const nextPos = nextMatchPositions().get(pos.match.next_match_id);
          if (nextPos) {
            $$renderer2.push("<!--[-->");
            $$renderer2.push(`<path${attr("d", getConnectorPath(pos, nextPos))} fill="none" class="stroke-slate-600" stroke-width="2"></path>`);
          } else {
            $$renderer2.push("<!--[!-->");
          }
          $$renderer2.push(`<!--]-->`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--><!--[-->`);
      const each_array_2 = ensure_array_like(layout.positions);
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let pos = each_array_2[$$index_2];
        $$renderer2.push(`<g${attr("transform", `translate(${stringify(pos.x)}, ${stringify(pos.y)})`)}>`);
        MatchCard($$renderer2, {
          match: pos.match,
          width: pos.width,
          height: pos.height,
          showStation: showStations
        });
        $$renderer2.push(`<!----></g>`);
      }
      $$renderer2.push(`<!--]--></g></svg></div>`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}

export { SingleElimBracket as S };
//# sourceMappingURL=SingleElimBracket-Df-_IjBN.js.map
