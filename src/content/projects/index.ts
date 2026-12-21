import { actionCombatGame } from "@/content/projects/action-combat-game";
import { bringerOfLight } from "@/content/projects/bringer-of-light";
import { simpleShootingGame } from "@/content/projects/simple-shooting-game";
import { tankAttack } from "@/content/projects/tank-attack";
import type { ProjectCaseStudy, ProjectGroup, ShowreelContent } from "@/content/types";

/*
 * DESIGN.md §3.2 confirmed groupings (user approved), combat/gameplay
 * systems first. Ids and labels match `site.workGroups` (left-edge nav).
 * A group with no projects is hidden.
 */
export const projectGroups: ProjectGroup[] = [
  {
    id: "games",
    label: "Games — HAYL Entertainment",
    projects: [bringerOfLight, actionCombatGame, simpleShootingGame, tankAttack],
  },
  {
    /* {{PLACEHOLDER}}: no web/backend projects in AUDIT.md yet. */
    id: "web-backend",
    label: "Other work — Web & Backend",
    projects: [],
  },
];

/** Every project in display order; drives routes and next/previous links. */
export const projects: ProjectCaseStudy[] = projectGroups.flatMap((group) => group.projects);

/** Muted gameplay reel shown at the top of `/work` (legacy `index.html` line 248; placement user approved). */
export const showreel: ShowreelContent = {
  video: {
    src: "/vid/compilation.mp4",
    type: "video/mp4",
    label: "Compilation reel of gameplay footage from REV. projects",
    poster: {
      src: "/img/posters/compilation.jpg",
      alt: "Gameplay reel still: an armoured warrior with a curved sword crosses an ornate stone boss arena toward the boss Grux, Guardian of the Gate",
      width: 1280,
      height: 720,
    },
  },
};
