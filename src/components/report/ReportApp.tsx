"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Menu,
  X,
} from "lucide-react";
import {
  navigation,
  reportMeta,
  sections,
  students,
  type NavItem,
  type PageId,
} from "@/data/report";
import { ReportPage } from "./ReportPage";

function isPageId(value: string): value is PageId {
  return navigation.some((item) => item.id === value);
}

function ContentsNav({
  current,
  onSelect,
}: {
  current: PageId;
  onSelect: (id: PageId) => void;
}) {
  return (
    <nav aria-label="Report contents">
      <ol className="contents-list">
        {navigation.map((item) => {
          const isActive = item.id === current;

          return (
            <li key={item.id}>
              <a
                className={`contents-link${isActive ? " is-active" : ""}`}
                href={`#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  onSelect(item.id);
                }}
              >
                <span className="contents-marker" aria-hidden="true">
                  {item.marker}
                </span>
                <span className="contents-label">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function ReportProgress({
  currentIndex,
  total,
}: {
  currentIndex: number;
  total: number;
}) {
  const value = Math.round(((currentIndex + 1) / total) * 100);

  return (
    <div className="report-progress">
      <div className="report-progress__meta">
        <span>Report progress</span>
        <span>
          {currentIndex + 1} / {total}
        </span>
      </div>
      <div
        className="report-progress__track"
        role="progressbar"
        aria-label="Report progress"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={currentIndex + 1}
      >
        <span style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function Cover({ onRead }: { onRead: () => void }) {
  return (
    <main id="report-main" className="cover" tabIndex={-1}>
      <div className="cover__inner">
        <header className="cover__header">
          <p className="cover__eyebrow">{reportMeta.eyebrow}</p>
          <div className="cover__rule" aria-hidden="true" />
          <h1 className="cover__title">{reportMeta.title}</h1>
          <p className="cover__course">{reportMeta.course}</p>
          <p className="cover__assessment">{reportMeta.assessment}</p>
        </header>

        <div className="cover__meta">
          <div className="cover__meta-item">
            <p className="cover__meta-label">{reportMeta.submittedToLabel}</p>
            <p className="cover__meta-value">{reportMeta.submittedTo}</p>
          </div>
          <div className="cover__meta-item">
            <p className="cover__meta-label">{reportMeta.dateLabel}</p>
            <p className="cover__meta-value">{reportMeta.date}</p>
          </div>
        </div>

        <section
          className="cover__students"
          aria-labelledby="cover-students-title"
        >
          <div className="cover__section-head">
            <h2 id="cover-students-title">{reportMeta.submittedBy}</h2>
            <span>{students.length} students</span>
          </div>
          <table className="cover-table">
            <caption className="sr-only">Student names and student IDs</caption>
            <thead>
              <tr>
                <th scope="col">Student Name</th>
                <th scope="col">Student ID</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <a
          className="cover__action"
          href="#introduction"
          onClick={(event) => {
            event.preventDefault();
            onRead();
          }}
        >
          Read the report
          <ArrowRight aria-hidden="true" size={18} strokeWidth={1.8} />
        </a>
      </div>
    </main>
  );
}

function Pager({
  previous,
  next,
  onNavigate,
}: {
  previous: NavItem | null;
  next: NavItem | null;
  onNavigate: (id: PageId) => void;
}) {
  return (
    <nav className="report-pager" aria-label="Report pagination">
      {previous ? (
        <a
          className="report-pager__link report-pager__link--previous"
          href={`#${previous.id}`}
          onClick={(event) => {
            event.preventDefault();
            onNavigate(previous.id);
          }}
        >
          <span className="report-pager__direction">
            <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.8} />
            Previous
          </span>
          <span className="report-pager__label">{previous.label}</span>
        </a>
      ) : (
        <span />
      )}

      {next ? (
        <a
          className="report-pager__link report-pager__link--next"
          href={`#${next.id}`}
          onClick={(event) => {
            event.preventDefault();
            onNavigate(next.id);
          }}
        >
          <span className="report-pager__direction">
            Next
            <ArrowRight aria-hidden="true" size={16} strokeWidth={1.8} />
          </span>
          <span className="report-pager__label">{next.label}</span>
        </a>
      ) : (
        <span />
      )}
    </nav>
  );
}

export default function ReportApp() {
  const [page, setPage] = useState<PageId>("cover");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const readHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      setPage(isPageId(hash) ? hash : "cover");
      setDrawerOpen(false);
    };

    readHash();
    window.addEventListener("hashchange", readHash);
    window.addEventListener("popstate", readHash);

    return () => {
      window.removeEventListener("hashchange", readHash);
      window.removeEventListener("popstate", readHash);
    };
  }, []);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: "instant" });
    window.scrollTo({ top: 0, behavior: "instant" });

    if (page !== "cover") {
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [page]);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (mql.matches) {
        setDrawerOpen(false);
      }
    };

    closeOnDesktop();
    mql.addEventListener("change", closeOnDesktop);

    return () => {
      mql.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const panel = drawerPanelRef.current;
      if (!panel) {
        return;
      }

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !panel.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !panel.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen, closeDrawer]);

  const navigate = useCallback((id: PageId) => {
    setPage(id);
    setDrawerOpen(false);

    const targetHash = `#${id}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
  }, []);

  const pageIndex = navigation.findIndex((item) => item.id === page);
  const previous = pageIndex > 0 ? navigation[pageIndex - 1] : null;
  const next =
    pageIndex < navigation.length - 1 ? navigation[pageIndex + 1] : null;
  const activeItem = navigation[pageIndex];
  const section = sections.find((item) => item.id === page);

  return (
    <div className="report-shell">
      <a
        className="skip-link"
        href="#report-main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("report-main")?.focus();
        }}
      >
        Skip to report content
      </a>

      {page === "cover" ? (
        <Cover onRead={() => navigate("introduction")} />
      ) : (
        <div className="report-layout">
          <aside className="report-sidebar">
            <div className="report-sidebar__inner">
              <div className="report-sidebar__brand">
                <BookOpen
                  aria-hidden="true"
                  className="report-sidebar__icon"
                  size={20}
                  strokeWidth={1.6}
                />
                <div>
                  <p className="report-sidebar__kicker">ETCH206</p>
                  <p className="report-sidebar__title">Digital Portfolio</p>
                </div>
              </div>

              <p className="report-sidebar__label">Contents</p>
              <ContentsNav current={page} onSelect={navigate} />

              <ReportProgress
                currentIndex={pageIndex}
                total={navigation.length}
              />
            </div>
          </aside>

          <div className="report-column">
            <header className="report-mobile-bar">
              <button
                ref={menuButtonRef}
                type="button"
                className="report-menu-button"
                aria-expanded={drawerOpen}
                aria-controls={drawerOpen ? "report-drawer" : undefined}
                aria-label="Open report contents"
                onClick={() => setDrawerOpen(true)}
              >
                <Menu aria-hidden="true" size={18} strokeWidth={1.8} />
                <span>Contents</span>
              </button>
              <span className="report-mobile-bar__title">
                {activeItem?.label ?? reportMeta.title}
              </span>
            </header>

            <main
              id="report-main"
              ref={mainRef}
              className="report-main"
              tabIndex={-1}
            >
              <div className="report-main-inner">
                {section ? (
                  <ReportPage key={section.id} section={section} />
                ) : null}

                <Pager
                  previous={previous}
                  next={next}
                  onNavigate={navigate}
                />
              </div>

              <footer className="report-footer">
                <span>{reportMeta.title}</span>
                <span>ETCH206 · 2026</span>
              </footer>
            </main>
          </div>

          {drawerOpen ? (
            <div className="report-drawer" id="report-drawer">
              <button
                type="button"
                className="report-drawer__backdrop"
                aria-label="Close report contents"
                onClick={closeDrawer}
              />
              <div
                ref={drawerPanelRef}
                className="report-drawer__panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="report-drawer-title"
              >
                <div className="report-drawer__head">
                  <p id="report-drawer-title">Contents</p>
                  <button
                    type="button"
                    className="report-drawer__close"
                    aria-label="Close report contents"
                    autoFocus
                    onClick={closeDrawer}
                  >
                    <X aria-hidden="true" size={20} strokeWidth={1.8} />
                  </button>
                </div>
                <ContentsNav current={page} onSelect={navigate} />
                <ReportProgress
                  currentIndex={pageIndex}
                  total={navigation.length}
                />
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
