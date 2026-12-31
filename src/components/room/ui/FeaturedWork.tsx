"use client";

import Image from "next/image";
import type { RoomProject } from "@/lib/room-projects";
import { useRoom, useRoomActions } from "../store";
import { useRoomUi } from "./context";

/**
 * Overview-only card that puts the hero project (Pagemate) on the homepage
 * above the bottom nav, without covering the rest of the room chrome.
 */
export function FeaturedWork({ project }: { project: RoomProject | undefined }) {
  const open = useRoom((s) => s.openSpot !== null);
  const actions = useRoomActions();
  const { openerRef } = useRoomUi();

  if (!project) return null;

  return (
    <aside className={open ? "room-featured is-hidden" : "room-featured"} aria-label="Featured work">
      {project.logo || project.image ? (
        <Image
          className={project.logo ? "room-featured-logo" : "room-featured-art"}
          src={project.logo ?? project.image ?? ""}
          alt=""
          width={project.logo ? 180 : 1200}
          height={project.logo ? 180 : 630}
        />
      ) : (
        <span className="room-featured-mark" aria-hidden="true">
          {project.title.charAt(0)}
        </span>
      )}
      <div className="room-featured-copy">
        <p className="room-featured-kicker">Featured work</p>
        <p className="room-featured-name">{project.title}</p>
        <p className="room-featured-desc">{project.description}</p>
        <p className="room-featured-actions">
          <a
            href="/work"
            className="room-featured-cta"
            onClick={(e) => {
              if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                return;
              }
              e.preventDefault();
              openerRef.current = e.currentTarget;
              actions.openSpot("work");
            }}
          >
            Open work
          </a>
          {project.externalLink ? (
            <a
              className="room-featured-ext"
              href={project.externalLink.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.externalLink.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </p>
      </div>
    </aside>
  );
}
