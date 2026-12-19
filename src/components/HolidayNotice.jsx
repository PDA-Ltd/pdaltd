import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import { GiRingingBell } from "react-icons/gi";
import { holidaySeason2026 } from "../assets/images";
import { useTranslation } from "../hooks/useTranslation";

/**
 * Seasonal office-closure notice.
 *
 * The notice puts itself up and takes itself down. `DISPLAY_START` and
 * `DISPLAY_END` below are the only things to change from one year to the next —
 * nobody has to remember to remove the banner in January, and a Christmas
 * notice can never be left sitting on the site in March.
 *
 * Two pieces live here:
 *   • `HolidayNoticeBar`  — the slim strip. Live text, so it reads properly on
 *                           a phone and in French.
 *   • `HolidayBanner`     — the full artwork, for the Contact page, where
 *                           someone actively trying to reach PDA will see it.
 *   • `HolidaySlide`      — the artwork as a hero carousel slide on the home page.
 *
 * The home page and the Contact page each carry the artwork itself, so the slim
 * strip stays off those two and runs everywhere else — see `BAR_EXCLUDED_PATHS`.
 *
 * The dates people read come from the translation files, so the English and
 * French wording can differ in format ("18 December" vs "18 décembre").
 */

// Inclusive start, exclusive end. Local time: this is a notice, not a contract,
// so the visitor's own clock is the right one to go by.
const DISPLAY_START = "2026-12-10";
const DISPLAY_END = "2027-01-12"; // Stays up through Monday 11 January, the day the offices reopen.

const DISMISSED_KEY = "holiday-notice-dismissed-2026";

// The home page shows the artwork in the hero carousel and the Contact page
// shows it above the form, so the strip would only repeat itself there.
const BAR_EXCLUDED_PATHS = ["/", "/contact"];

const toDate = (iso) => {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const isHolidayNoticeActive = (now = new Date()) => {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return today >= toDate(DISPLAY_START) && today < toDate(DISPLAY_END);
};

/**
 * The cookie banner sits at the bottom of the screen too, and it has to come
 * first — it is the one the visitor is legally owed. We wait for it to be
 * settled before showing the seasonal strip underneath it.
 */
const cookieBannerIsSettled = () => {
  try {
    return Boolean(
      localStorage.getItem("cookieConsent") || sessionStorage.getItem("cookieBannerClosed")
    );
  } catch {
    // Private browsing, or storage blocked. Showing the notice is the safer
    // failure: a visitor seeing both is better than a visitor seeing neither.
    return true;
  }
};

/**
 * A bell that swings gently, for decoration only. `prefers-reduced-motion` is
 * respected by framer-motion's `useReducedMotion` consumers; here the swing is
 * small and slow enough to be unobtrusive either way.
 */
/**
 * Used by the Contact page banner only. The artwork spells out the greeting and
 * the closure dates, but in English alone, so on that page the words below are
 * hidden from desktop width up where they would simply repeat it. They are kept
 * at every width in French, since a French visitor reading an English-only image
 * would otherwise be left with nothing, and on small screens in either language,
 * where the artwork is too small to read.
 *
 * The home page hero keeps the full wording — see `HolidaySlide`.
 */
const hidesDuplicate = (language) => language !== "fr";
const duplicateHiddenOnDesktop = (language) => (hidesDuplicate(language) ? "md:hidden" : "");

const SwingingBell = ({ delay = 0, className = "" }) => (
  <motion.span
    aria-hidden="true"
    className={`text-[#f0c14b] shrink-0 ${className}`}
    initial={{ rotate: -12 }}
    animate={{ rotate: [-12, 12, -12] }}
    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay }}
    style={{ transformOrigin: "50% 10%" }}
  >
    <GiRingingBell />
  </motion.span>
);

export const HolidayNoticeBar = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  // Trailing slashes and the PDA Africa sub-site both resolve here, so compare
  // on a normalised path rather than the raw one.
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const excluded = BAR_EXCLUDED_PATHS.includes(path);

  useEffect(() => {
    if (!isHolidayNoticeActive()) return undefined;

    let dismissed = false;
    try {
      dismissed = Boolean(sessionStorage.getItem(DISMISSED_KEY));
    } catch {
      dismissed = false;
    }
    if (dismissed) return undefined;

    // Re-check shortly after load so the strip appears once the visitor has
    // dealt with the cookie banner, without needing a page change.
    if (cookieBannerIsSettled()) {
      setVisible(true);
      return undefined;
    }

    const poll = window.setInterval(() => {
      if (cookieBannerIsSettled()) {
        setVisible(true);
        window.clearInterval(poll);
      }
    }, 1000);

    return () => window.clearInterval(poll);
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISSED_KEY, "true");
    } catch {
      // Nothing to remember it with; it will simply show again next page load.
    }
  };

  return (
    <AnimatePresence>
      {visible && !excluded && (
        <motion.div
          id="holiday-notice-bar"
          role="region"
          aria-label={t("holidayNotice.regionLabel")}
          className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-[#6d1119] via-[#8d1a24] to-[#6d1119] text-white shadow-[0_-4px_20px_rgba(0,0,0,0.25)] border-t-4 border-[#d4a437]"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 pr-12 sm:pr-14">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-1 sm:gap-3 text-center sm:text-left">
              <p className="font-poppins font-bold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2">
                <SwingingBell className="text-base sm:text-lg" />
                {t("holidayNotice.greeting")}
                <SwingingBell className="text-base sm:text-lg" delay={0.4} />
              </p>
              <p className="font-poppins text-sm sm:text-base">
                {t("holidayNotice.closedLabel")}{" "}
                <span className="font-semibold sm:whitespace-nowrap">
                  {t("holidayNotice.dates")}
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={dismiss}
            aria-label={t("holidayNotice.dismiss")}
            className="absolute top-1/2 -translate-y-1/2 right-3 sm:right-5 w-9 h-9 flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a437]"
          >
            <FaTimes />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * The artwork, with the closure details repeated underneath as live text.
 * The image carries the words in English only and shrinks to an unreadable
 * strip on a phone, so it is marked decorative and the text below does the
 * actual work of telling people when the offices are shut.
 */
export const HolidayBanner = ({ className = "" }) => {
  const { t, language } = useTranslation();
  const duplicatesArtwork = duplicateHiddenOnDesktop(language);

  if (!isHolidayNoticeActive()) return null;

  return (
    <motion.aside
      role="region"
      aria-label={t("holidayNotice.regionLabel")}
      className={`w-full overflow-hidden rounded-2xl shadow-lg ${className}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <img
        src={holidaySeason2026}
        alt=""
        aria-hidden="true"
        className="w-full object-cover"
        loading="lazy"
        decoding="async"
      />
      <div className="bg-gradient-to-r from-[#6d1119] via-[#8d1a24] to-[#6d1119] text-white px-5 py-4 sm:px-8 sm:py-5 text-center">
        <div className={duplicatesArtwork}>
          <p className="font-poppins font-bold text-base sm:text-lg flex items-center justify-center gap-2">
            <SwingingBell className="text-lg" />
            {t("holidayNotice.greeting")}
            <SwingingBell className="text-lg" delay={0.4} />
          </p>
          <p className="font-poppins text-sm sm:text-base mt-1">
            {t("holidayNotice.closedLabel")}{" "}
            <span className="font-semibold">{t("holidayNotice.dates")}</span>
          </p>
        </div>
        <p className="font-poppins text-sm sm:text-base mt-2 text-[#f3d79a]">
          {t("holidayNotice.reopen")}
        </p>
      </div>
    </motion.aside>
  );
};

/**
 * The artwork as a slide in the home page hero carousel.
 *
 * The hero crops its photographs with `object-cover`, which would cut the words
 * straight off this one — it is a wide strip, not a photo. So the slide keeps
 * the whole image with `object-contain` on a matching red field, and the closure
 * details sit underneath as live text that survives a phone screen and switches
 * to French.
 *
 * It fills whatever container it is given, so the hero keeps control of height.
 */
export const HolidaySlide = () => {
  const { t } = useTranslation();

  return (
    <div
      role="region"
      aria-label={t("holidayNotice.regionLabel")}
      className="w-full h-full bg-gradient-to-r from-[#5d0e15] via-[#8d1a24] to-[#5d0e15] flex flex-col items-center justify-center px-4 py-6"
    >
      <img
        src={holidaySeason2026}
        alt=""
        aria-hidden="true"
        className="w-full max-w-5xl max-h-[52%] object-contain"
        loading="eager"
        decoding="async"
      />

      {/* The hero keeps the wording in full, at every width and in both
          languages. Only the Contact page trims it — see `HolidayBanner`. */}
      <div className="mt-3 sm:mt-5 text-center text-white font-poppins max-w-3xl">
        <p className="font-bold text-base sm:text-xl wide:text-3xl flex items-center justify-center gap-2 sm:gap-3">
          <SwingingBell className="text-lg sm:text-2xl" />
          {t("holidayNotice.greeting")}
          <SwingingBell className="text-lg sm:text-2xl" delay={0.4} />
        </p>
        <p className="mt-1 sm:mt-2 text-xs sm:text-base wide:text-xl">
          {t("holidayNotice.closedLabel")}{" "}
          <span className="font-semibold">{t("holidayNotice.dates")}</span>
        </p>
        <p className="mt-1 text-xs sm:text-sm wide:text-lg text-[#f3d79a]">
          {t("holidayNotice.reopen")}
        </p>
      </div>
    </div>
  );
};

export default HolidayNoticeBar;
