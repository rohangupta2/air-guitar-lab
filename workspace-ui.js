export function setupWorkspaceUI() {
  const library = document.getElementById("course-library");
  const librarySummary = document.getElementById("library-summary");
  const mobileLesson = document.getElementById("mobile-lesson");
  const lessonTitle = document.getElementById("lesson-title");
  const narrowViewport = matchMedia("(max-width: 880px)");
  const stackedStudio = matchMedia("(max-width: 740px)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const studio = document.getElementById("studio-columns");
  const mobileNotes = document.getElementById("mobile-notes-slot");
  const notesPanel = document.getElementById("notes-panel");
  const notesToggle = document.getElementById("notes-toggle");
  const notesTabs = document.getElementById("notes-tabs");
  const notesBody = document.getElementById("notes-body");
  const tabs = [...notesTabs.querySelectorAll('[role="tab"]')];
  let notesOpen = false;
  let notesAvailable = true;
  let previousLesson;

  function fadeIn(element) {
    if (reducedMotion.matches) return;
    element.getAnimations().forEach(animation => animation.cancel());
    element.animate([{ opacity: .48, transform: "translateY(3px)" }, { opacity: 1, transform: "none" }],
      { duration: 170, easing: "cubic-bezier(.2,.7,.3,1)" });
  }

  function syncNotes() {
    const stacked = stackedStudio.matches;
    const destination = stacked ? mobileNotes : studio;
    if (notesPanel.parentElement !== destination) destination.append(notesPanel);
    notesToggle.hidden = !stacked || !notesAvailable;
    notesPanel.hidden = !notesAvailable || stacked && !notesOpen;
    notesToggle.setAttribute("aria-expanded", String(stacked && notesOpen && notesAvailable));
    studio.dataset.notesOpen = String(stacked && notesOpen && notesAvailable);
    studio.dataset.notesAvailable = String(notesAvailable);
  }
  syncNotes();
  stackedStudio.addEventListener("change", syncNotes);
  notesToggle.addEventListener("click", () => {
    notesOpen = !notesOpen;
    syncNotes();
    if (notesOpen) fadeIn(notesPanel);
  });

  function selectNotesTab(selected, moveFocus = false) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      const pane = document.getElementById(tab.getAttribute("aria-controls"));
      pane.hidden = !active;
      if (active) fadeIn(pane);
    }
    notesBody.scrollTop = 0;
    if (moveFocus) selected.focus();
  }
  for (const tab of tabs) tab.addEventListener("click", () => selectNotesTab(tab));
  notesTabs.addEventListener("keydown", event => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    const next = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectNotesTab(tabs[next], true);
  });

  const adaptLibrary = () => { library.open = !narrowViewport.matches; };
  adaptLibrary();
  narrowViewport.addEventListener("change", adaptLibrary);
  library.addEventListener("toggle", () => {
    if (!narrowViewport.matches && !library.open) library.open = true;
  });
  library.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !narrowViewport.matches || !library.open) return;
    event.preventDefault();
    library.open = false;
    librarySummary.focus();
  });

  const settingsButton = document.getElementById("settings-open");
  const settings = document.getElementById("settings-dialog");
  const settingsClose = document.getElementById("settings-close");
  const isBackdrop = event => {
    if (event.target !== settings) return false;
    const { left, right, top, bottom } = settings.getBoundingClientRect();
    return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
  };

  settingsButton.addEventListener("click", () => settings.showModal());
  settingsClose.addEventListener("click", () => settings.close());
  let pressedBackdrop = false;
  settings.addEventListener("pointerdown", event => {
    pressedBackdrop = event.button === 0 && isBackdrop(event);
  });
  settings.addEventListener("pointercancel", () => { pressedBackdrop = false; });
  settings.addEventListener("click", event => {
    if (pressedBackdrop && isBackdrop(event)) settings.close();
    pressedBackdrop = false;
  });

  return {
    updateLesson({ name, title }) {
      const label = [name, title].filter(Boolean).join(" · ");
      mobileLesson.textContent = label;
      if (previousLesson && previousLesson !== label) {
        notesBody.scrollTop = 0;
        fadeIn(lessonTitle);
      }
      previousLesson = label;
    },
    onLessonSelected({ focusTitle = false } = {}) {
      if (narrowViewport.matches) library.open = false;
      if (focusTitle) lessonTitle.focus();
    },
    setNotesAvailable(available) {
      notesAvailable = available;
      syncNotes();
    },
    showRecall(show) {
      notesTabs.hidden = show;
      notesBody.hidden = show;
      if (show) {
        notesOpen = true;
        syncNotes();
      }
    }
  };
}
