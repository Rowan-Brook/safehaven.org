(function () {
  function initConceptDeck() {
    const deck = document.getElementById("concept-deck");
    if (!deck) return;

    const cards = Array.from(deck.querySelectorAll(".deck-card"));
    if (cards.length < 2) return;

    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const DWELL_MS = 4200;
    const LIFT_MS = 460;
    const EXIT_MS = 480;
    const SETTLE_MS = 520;

    // Ordered front (index 0) to back (index cards.length - 1)
    let order = cards.slice();
    let isHovered = false;
    let isFocused = false;
    let isTouchHeld = false;
    let isAnimating = false;
    let cycleTimer = null;
    let stepTimers = [];

    function clearTimers() {
      if (cycleTimer) {
        clearTimeout(cycleTimer);
        cycleTimer = null;
      }
      stepTimers.forEach((id) => clearTimeout(id));
      stepTimers = [];
    }

    function applyPositions() {
      order.forEach((card, index) => {
        card.setAttribute("data-pos", String(index));
        card.setAttribute("aria-hidden", index === 0 ? "false" : "true");
        card.classList.remove("is-lifting", "is-exiting", "is-tucking");
      });
    }

    function isPaused() {
      return isHovered || isFocused || isTouchHeld || document.hidden || reduceMotionQuery.matches;
    }

    function scheduleNext(delay) {
      if (cycleTimer) clearTimeout(cycleTimer);
      if (isPaused() || isAnimating) return;
      cycleTimer = setTimeout(advanceDeck, typeof delay === "number" ? delay : DWELL_MS);
    }

    function advanceDeck() {
      if (isAnimating || isPaused()) return;
      isAnimating = true;

      const front = order[0];
      // Phase 1: Gentle pick-up lift (scale ~1.035, straighten from -5deg to -2deg)
      front.classList.add("is-lifting");

      const t1 = setTimeout(() => {
        // Phase 2: Glide smoothly off to the side
        front.classList.remove("is-lifting");
        front.classList.add("is-exiting");

        const t2 = setTimeout(() => {
          // Phase 3: Tuck behind the rear stack cleanly (zero z-index jump over front)
          front.classList.remove("is-exiting");
          front.classList.add("is-tucking");
          order.push(order.shift());

          // Rear cards advance forward immediately while old front settles at rear
          order.forEach((card, index) => {
            if (card === front) {
              card.setAttribute("data-pos", String(order.length - 1));
              card.setAttribute("aria-hidden", "true");
            } else {
              card.setAttribute("data-pos", String(index));
              card.setAttribute("aria-hidden", index === 0 ? "false" : "true");
            }
          });

          const t3 = setTimeout(() => {
            front.classList.remove("is-tucking");
            isAnimating = false;
            scheduleNext(DWELL_MS);
          }, SETTLE_MS);
          stepTimers.push(t3);
        }, EXIT_MS);
        stepTimers.push(t2);
      }, LIFT_MS);
      stepTimers.push(t1);
    }

    function handlePauseChange() {
      if (isPaused()) {
        if (cycleTimer) {
          clearTimeout(cycleTimer);
          cycleTimer = null;
        }
        deck.setAttribute("data-paused", "true");
      } else {
        deck.removeAttribute("data-paused");
        scheduleNext(isAnimating ? DWELL_MS : 1800);
      }
    }

    // Hover pause
    deck.addEventListener("mouseenter", () => {
      isHovered = true;
      handlePauseChange();
    });
    deck.addEventListener("mouseleave", () => {
      isHovered = false;
      handlePauseChange();
    });

    // Keyboard focus pause
    deck.addEventListener("focusin", () => {
      isFocused = true;
      handlePauseChange();
    });
    deck.addEventListener("focusout", (event) => {
      if (!deck.contains(event.relatedTarget)) {
        isFocused = false;
        handlePauseChange();
      }
    });

    // Touch-hold pause
    deck.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch" || event.pointerType === "pen") {
        isTouchHeld = true;
        handlePauseChange();
      }
    });
    const releaseTouch = () => {
      if (isTouchHeld) {
        isTouchHeld = false;
        handlePauseChange();
      }
    };
    window.addEventListener("pointerup", releaseTouch);
    window.addEventListener("pointercancel", releaseTouch);

    // Tab visibility pause
    document.addEventListener("visibilitychange", handlePauseChange);

    // Reduced motion listener
    const onMotionChange = () => {
      if (reduceMotionQuery.matches) {
        clearTimers();
        isAnimating = false;
        applyPositions();
      }
      handlePauseChange();
    };
    if (typeof reduceMotionQuery.addEventListener === "function") {
      reduceMotionQuery.addEventListener("change", onMotionChange);
    }

    applyPositions();
    if (!reduceMotionQuery.matches) {
      scheduleNext(DWELL_MS);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initConceptDeck);
  } else {
    initConceptDeck();
  }
})();
