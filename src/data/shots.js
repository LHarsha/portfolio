// Screenshots of the live projects, taken from the deployed apps on 2026-10-24 (Solar System and
// Raft Failure Lab on 2026-11-02, Telugu LLM Eval on 2026-11-06, Mochi on 2026-12-02 from its demo feed).
// Voice Agent is an Android app with nothing to screenshot; it shows a drawing (src/art/VoiceOrb.jsx).
// tv: cropped to the TV screen's shape · wide: desktop (1440×900) · tall: phone (390×844).
import syncTv from '../assets/shots/sync-or-solo-tv.webp';
import syncWide from '../assets/shots/sync-or-solo-wide.webp';
import syncTall from '../assets/shots/sync-or-solo-tall.webp';
import bugTv from '../assets/shots/bugloop-tv.webp';
import bugWide from '../assets/shots/bugloop-wide.webp';
import bugTall from '../assets/shots/bugloop-tall.webp';
import solarTv from '../assets/shots/solar-system-tv.webp';
import solarWide from '../assets/shots/solar-system-wide.webp';
import solarTall from '../assets/shots/solar-system-tall.webp';
import raftTv from '../assets/shots/raft-failure-lab-tv.webp';
import raftWide from '../assets/shots/raft-failure-lab-wide.webp';
import raftTall from '../assets/shots/raft-failure-lab-tall.webp';
import teluguTv from '../assets/shots/telugu-llm-eval-tv.webp';
import teluguWide from '../assets/shots/telugu-llm-eval-wide.webp';
import teluguTall from '../assets/shots/telugu-llm-eval-tall.webp';
import mochiTv from '../assets/shots/mochi-tv.webp';
import mochiWide from '../assets/shots/mochi-wide.webp';
import mochiTall from '../assets/shots/mochi-tall.webp';

const TV = { width: 800, height: 657 };
const WIDE = { width: 1440, height: 900 };
const TALL = { width: 600, height: 1298 };

export const shots = {
  'sync-or-solo': {
    tv: { src: syncTv, ...TV, alt: 'Sync or Solo home screen: "Think alike, or stand alone." with buttons to host or join a game' },
    wide: { src: syncWide, ...WIDE, alt: 'Sync or Solo on a laptop: the home screen with a Create a room button and a box for a 4-letter room code', caption: 'The home screen' },
    tall: { src: syncTall, ...TALL, alt: 'Sync or Solo on a phone: a freshly made room showing its 4-letter code and a name field', caption: 'A new room, on a phone' },
  },
  bugloop: {
    tv: { src: bugTv, ...TV, alt: 'BugLoop showing a diagnosis: the error and code on the left, observed facts and ranked hypotheses on the right' },
    wide: { src: bugWide, ...WIDE, alt: 'BugLoop on a laptop: a React error broken down into observed facts and hypotheses ranked by confidence', caption: 'A diagnosis, step by step' },
    tall: { src: bugTall, ...TALL, alt: 'BugLoop on a phone: the welcome card explaining how to start a diagnosis', caption: 'Getting started, on a phone' },
  },
  'solar-system': {
    tv: { src: solarTv, ...TV, alt: 'Solar System: the planets on their orbits around the Sun, each where it really is today' },
    wide: { src: solarWide, ...WIDE, alt: "Solar System on a laptop: the camera has flown to Saturn and its fact sheet is open beside the rings", caption: 'Flying to Saturn opens its fact sheet' },
    tall: { src: solarTall, ...TALL, alt: 'Solar System on a phone: the inner planets around the Sun with the date and time controls below', caption: 'The Solar System, on a phone' },
  },
  'raft-failure-lab': {
    tv: { src: raftTv, ...TV, alt: 'Raft Failure Lab replaying a leader crash: node n2 has won the election and the timeline shows each node’s term' },
    wide: { src: raftWide, ...WIDE, alt: 'Raft Failure Lab on a laptop: the leader-crash scenario marked Safe, the five-node cluster, the event log and the timeline', caption: 'Replaying a leader crash: all three guarantees held' },
    tall: { src: raftTall, ...TALL, alt: 'Raft Failure Lab on a phone: the cluster with n2 as the new leader and the event log below', caption: 'The replay, on a phone' },
  },
  'telugu-llm-eval': {
    tv: { src: teluguTv, ...TV, alt: 'Telugu LLM Eval leaderboard: 30 questions, 2 models evaluated, Gemma 4 31B at 93.3% and Gemini 3.5 Flash-Lite at 86.7% against a random-guess baseline' },
    wide: { src: teluguWide, ...WIDE, alt: 'Telugu LLM Eval on a laptop: the leaderboard with scores per capability and 95% confidence intervals for each model', caption: 'The leaderboard: two models and a random baseline' },
    tall: { src: teluguTall, ...TALL, alt: 'Telugu LLM Eval on a phone: the leaderboard rows with each model’s confidence interval', caption: 'The leaderboard, on a phone' },
  },
  mochi: {
    tv: { src: mochiTv, ...TV, alt: 'Mochi, a small peach-coloured pet, frowning at the bottom of a feed with a speech bubble: "okay. that’s ENOUGH."' },
    wide: { src: mochiWide, ...WIDE, alt: 'Mochi has closed the feed: a dark page reading "Mochi closed this tab. go do something nice", with Mochi beside the red × saying "bye bye, feed"', caption: 'Time’s up on the demo feed: Mochi closes the tab' },
    // Mochi sits at the bottom of the screen, so the cropped phone frame keeps the bottom in view
    tall: { src: mochiTall, ...TALL, alt: 'Mochi on a phone, at the bottom of the feed, saying "you’ve been scrolling for a while... wrap it up?"', caption: 'Getting worried, on a phone', position: 'bottom' },
  },
};
