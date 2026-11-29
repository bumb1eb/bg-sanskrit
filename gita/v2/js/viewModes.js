/* ============================================================
   viewModes.js — Controls visibility of all Sanskrit layers (FIXED SYNC TIMING)
   ------------------------------------------------------------
   Responsibilities:
   - Show/hide sandhi + translit + inline phrase groups + meaning order
   - Sync 3-step segmented bar with right-panel checkboxes
   - Show/hide translation
   - Force critical grammar re-coloring upon element reveal
   ============================================================ */

function show(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = "block";
}

function hide(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = "none";
}

// ⭐ HELPER: Automatically runs re-rendering and re-coloring frameworks
function forceUIRefresh() {
  if (typeof chapters !== 'undefined' && typeof currentChapter !== 'undefined' && typeof currentVerseIndex !== 'undefined') {
    const verseObj = chapters[currentChapter][currentVerseIndex];
    
    // Explicitly rebuild structural layouts to clean DOM tokens
    if (typeof renderSandhi === "function") renderSandhi(verseObj);
    if (typeof renderTranslit === "function") renderTranslit(verseObj);
    if (typeof renderPhraseGroups === "function") renderPhraseGroups(verseObj);
    if (typeof renderMeaningOrder === "function") renderMeaningOrder(verseObj);
    
    // Repaint all visible layouts immediately
    if (typeof applyGrammarColoring === "function") applyGrammarColoring();
    if (typeof attachHoverMeanings === "function") attachHoverMeanings();
  }
}

/* ============================================================
   1. SANDHI / TRANSLIT SLIDER
   ============================================================ */

function toggleSandhiTranslit() {
  const slider = document.getElementById("toggle-slider");

  if (slider.checked) {
    hide("sandhi");
    show("translit");
  } else {
    show("sandhi");
    hide("translit");
  }
  
  // ⭐ FIX: Force color engine evaluation when flipping between Devanagari and IAST
  forceUIRefresh();
}


/* ============================================================
   UNIFIED ANALYTICAL MODE CONTROLLER (Parchment → Split → Phrases → Meaning)
   ============================================================ */

let stageSplitTimer = null;

function restoreParchmentStage() {
  clearTimeout(stageSplitTimer);
  const stage = document.getElementById("verse-stage");
  if (stage) {
    stage.classList.add("parchment-active");
    stage.classList.remove("stage-dissolved");
  }

  setScriptToggleEnabled(false);

  document.querySelectorAll(".segmented-bar .seg-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === "original");
  });

  hide("sandhi-translit-wrapper");
  hide("sandhi");
  hide("translit");
  show("shloka");

  if (typeof clearAnimations === "function") {
    clearAnimations();
  }
}


function setAnalyticalMode(mode, animateCompoundSplit = false) {
  const stage      = document.getElementById("verse-stage");
  const sandhiChk  = document.getElementById("toggle-sandhi");
  const phraseChk  = document.getElementById("toggle-phrase-groups");
  const meaningChk = document.getElementById("toggle-meaning-order");
  const wrapper    = document.getElementById("sandhi-translit-wrapper");

  clearTimeout(stageSplitTimer);

  // Always keep standalone legacy sections hidden
  hide("phrase-groups-wrapper");
  hide("meaning-order-wrapper");

  // Keep stage controls visible across all 4 tabs
  const controlsEl = document.getElementById("stage-controls");
  if (controlsEl) {
    controlsEl.classList.add("controls-visible");
  }

  // Keep parchment visible across all modes
  if (stage) {
    stage.classList.add("parchment-active");
    stage.classList.remove("stage-dissolved");
  }

  // MODE 0: ORIGINAL VERSE (Restores joined shloka & grays out script toggle)
  if (mode === "original") {
    if (sandhiChk) sandhiChk.checked = false;
    if (phraseChk) phraseChk.checked = false;
    if (meaningChk) meaningChk.checked = false;

    setScriptToggleEnabled(false);

    if (wrapper) {
      wrapper.classList.remove("show-phrase-groups", "show-meaning-order", "splitting-animate");
    }

    document.querySelectorAll(".segmented-bar .seg-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mode === "original");
    });

    hide("sandhi-translit-wrapper");
    hide("sandhi");
    hide("translit");
    show("shloka");

    if (typeof clearAnimations === "function") {
      clearAnimations();
    }
    return;
  }

  // Enable script toggle and sync checkboxes for Split / Phrases / Meaning
  setScriptToggleEnabled(true);
  if (sandhiChk) sandhiChk.checked = true;

  if (mode === "split") {
    if (phraseChk) phraseChk.checked = false;
    if (meaningChk) meaningChk.checked = false;
    if (wrapper) wrapper.classList.remove("show-phrase-groups", "show-meaning-order");
  } else if (mode === "phrases") {
    if (phraseChk) phraseChk.checked = true;
    if (meaningChk) meaningChk.checked = false;
    if (wrapper) {
      wrapper.classList.add("show-phrase-groups");
      wrapper.classList.remove("show-meaning-order");
    }
  } else if (mode === "meaning") {
    if (phraseChk) phraseChk.checked = false;
    if (meaningChk) meaningChk.checked = true;
    if (wrapper) {
      wrapper.classList.remove("show-phrase-groups");
      wrapper.classList.add("show-meaning-order");
    }
  }

  // Update active button state on the 4-step segmented bar
  document.querySelectorAll(".segmented-bar .seg-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === mode);
  });

  // Check if we are coming from Original Verse so the 2-beat split animation only runs then
  const isComingFromOriginal = document.getElementById("shloka")?.style.display !== "none";
  const shouldAnimateSplit = animateCompoundSplit && mode === "split" && isComingFromOriginal;

  // Helper that replaces #shloka in-place with the active analytical layer
  const revealAnalyticalLayer = () => {
    hide("shloka");
    show("sandhi-translit-wrapper");

    if (wrapper) {
      wrapper.classList.remove("stage-reveal", "splitting-animate");
      void wrapper.offsetWidth; // trigger reflow for smooth fade-in
      wrapper.classList.add("stage-reveal");
      if (shouldAnimateSplit) {
        wrapper.classList.add("splitting-animate");
      }
    }

    const useTranslit = document.getElementById("toggle-slider")?.checked;
    if (useTranslit) {
      hide("sandhi");
      show("translit");
    } else {
      show("sandhi");
      hide("translit");
    }

    if (typeof runAnimations === "function") {
      runAnimations();
    }
    forceUIRefresh();
  };

  // Beat 1: Highlight & underline compounds on raw shloka, then unfold into split parts
  if (shouldAnimateSplit) {
    show("shloka");
    hide("sandhi-translit-wrapper");
    if (typeof runAnimations === "function") {
      runAnimations();
    }
    stageSplitTimer = setTimeout(revealAnalyticalLayer, 650);
  } else {
    revealAnalyticalLayer();
  }
}


function setScriptToggleEnabled(enabled) {
  const sliderRow = document.querySelector(".script-toggle-row");
  const sliderInput = document.getElementById("toggle-slider");
  if (sliderRow) {
    sliderRow.classList.toggle("script-disabled", !enabled);
  }
  if (sliderInput) {
    sliderInput.disabled = !enabled;
  }
}



/* ============================================================
   2. SEPARATE JOINED WORDS (Master On/Off for Unified Stage)
   ============================================================ */

document.getElementById("toggle-sandhi").addEventListener("change", () => {
  const checked = document.getElementById("toggle-sandhi").checked;

  if (checked) {
    const phraseChecked = document.getElementById("toggle-phrase-groups")?.checked;
    const meaningChecked = document.getElementById("toggle-meaning-order")?.checked;
    const activeMode = meaningChecked ? "meaning" : phraseChecked ? "phrases" : "split";

    // Pass true to play the 2-beat compound underline → in-place split animation
    setAnalyticalMode(activeMode, true);
  } else {
    restoreParchmentStage();
  }
});


/* ============================================================
   3. PHRASE GROUPS (Synced Checkbox)
   ============================================================ */

document.getElementById("toggle-phrase-groups").addEventListener("change", () => {
  const checked = document.getElementById("toggle-phrase-groups").checked;
  if (checked) {
    setAnalyticalMode("phrases");
  } else {
    const meaningChecked = document.getElementById("toggle-meaning-order")?.checked;
    setAnalyticalMode(meaningChecked ? "meaning" : "split");
  }
});


/* ============================================================
   4. MEANING ORDER (Synced Checkbox)
   ============================================================ */

document.getElementById("toggle-meaning-order").addEventListener("change", () => {
  const checked = document.getElementById("toggle-meaning-order").checked;
  if (checked) {
    setAnalyticalMode("meaning");
  } else {
    const phraseChecked = document.getElementById("toggle-phrase-groups")?.checked;
    setAnalyticalMode(phraseChecked ? "phrases" : "split");
  }
});


/* ============================================================
   5. VERBATIM TRANSLATION
   ============================================================ */

document.getElementById("toggle-translation").addEventListener("change", () => {
  const checked = document.getElementById("toggle-translation").checked;
  checked ? show("translation-wrapper") : hide("translation-wrapper");
  forceUIRefresh();
});


/* ============================================================
   6. RESET VIEW MODES
   ============================================================ */

function resetViewModes() {
  document.getElementById("toggle-sandhi").checked = false;
  document.getElementById("toggle-phrase-groups").checked = false;
  document.getElementById("toggle-meaning-order").checked = false;
  document.getElementById("toggle-translation").checked = false;
  document.getElementById("toggle-slider").checked = false;

  const wrapper = document.getElementById("sandhi-translit-wrapper");
  if (wrapper) {
    wrapper.classList.remove("show-phrase-groups", "show-meaning-order", "stage-reveal");
  }

  document.querySelectorAll(".segmented-bar .seg-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === "original");
  });

  restoreParchmentStage();

  hide("phrase-groups-wrapper");
  hide("meaning-order-wrapper");
  hide("translation-wrapper");
  hide("cases-wrapper");
}



/* ============================================================
   7. INITIAL STATE
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  resetViewModes();
});
