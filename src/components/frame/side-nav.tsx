"use client";

import { useId } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { NavDissolveItem } from "@/components/frame/nav-dissolve-item";
import { site } from "@/content/site";

const WORK_HREF = "/work";

/* `/` only matches itself; every other item also matches its child routes. */
function matchesRoute(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type SideNavProps = {
  /** Called after any nav link is activated (closes the mobile menu). */
  onNavigate?: () => void;
};

/*
 * DESIGN.md §2.1 left-edge nav: plain text `Home`, `Work`, `About`.
 * Active item gets a 4px dot; hover gets a borderless pill. On any `/work`
 * route the Work item expands in place into grouped sub-items beside a 1px
 * guide line; each label and sub-item materializes via `NavDissolveItem`,
 * staggered top to bottom. The list carries a negative left margin so item
 * text aligns with the frame margin while the active dot hangs just outside it.
 */
export function SideNav({ onNavigate }: SideNavProps) {
  const pathname = usePathname();
  const groupsId = useId();
  const visibleGroups = site.workGroups.filter((group) => group.items.length > 0);
  /* Stagger order of each group's label: after every label + item above it. */
  const groupStarts = visibleGroups.map((_, groupIndex) =>
    visibleGroups
      .slice(0, groupIndex)
      .reduce((count, group) => count + 1 + group.items.length, 0),
  );

  return (
    <nav aria-label={site.frameLabels.nav}>
      <ul className="-ml-4 flex flex-col gap-0.5">
        {site.nav.map((item) => {
          const isActive = matchesRoute(pathname, item.href);
          const isExact = pathname === item.href;
          const isWork = item.href === WORK_HREF;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isExact ? "page" : isActive ? "true" : undefined}
                aria-expanded={isWork ? isActive : undefined}
                aria-controls={isWork ? groupsId : undefined}
                className={`relative inline-flex min-h-8 items-center rounded-pill pr-3 pl-4 text-frame transition-colors duration-[var(--dur-fast)] ease-ui hover:bg-pill-hover hover:text-text-primary ${
                  isActive ? "font-medium text-text-primary" : "font-normal text-text-muted"
                }`}
              >
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1.5 size-1 -translate-y-1/2 rounded-pill bg-dot-active"
                  />
                ) : null}
                {item.label}
              </Link>

              {isWork ? (
                <div
                  id={groupsId}
                  hidden={!isActive}
                  className="flex flex-col gap-3 pt-2 pb-1"
                >
                  {visibleGroups.map((group, groupIndex) => {
                    const labelId = `${groupsId}-${group.id}`;
                    const labelOrder = groupStarts[groupIndex];

                    return (
                      <div key={group.id} className="flex flex-col gap-1">
                        <p id={labelId} className="pl-4 text-frame-sub text-text-muted">
                          <NavDissolveItem active={isActive} index={labelOrder}>
                            {group.label}
                          </NavDissolveItem>
                        </p>
                        <ul
                          aria-labelledby={labelId}
                          className="relative ml-4 flex flex-col pl-2 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-guide-line before:content-['']"
                        >
                          {group.items.map((project, itemIndex) => {
                            const isCurrent = pathname === project.href;

                            return (
                              <li key={project.href}>
                                <NavDissolveItem active={isActive} index={labelOrder + 1 + itemIndex}>
                                  <Link
                                    href={project.href}
                                    onClick={onNavigate}
                                    aria-current={isCurrent ? "page" : undefined}
                                    className={`inline-flex min-h-7 items-center rounded-pill px-2 text-frame-sub transition-colors duration-[var(--dur-fast)] ease-ui hover:bg-pill-hover hover:text-text-primary ${
                                      isCurrent ? "text-text-primary" : "text-text-muted"
                                    }`}
                                  >
                                    {project.label}
                                  </Link>
                                </NavDissolveItem>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
