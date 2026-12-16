import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { pic, micro, vid } from "../assets/icons";
import { galamseyReport, glasses, indigenous, realimpact, education, march26quarter } from "../assets/images";
import Button from "../components/Button";
import BookSlider from "../components/BookSlider";
import FilterableTable from "../components/FilterableTable";
import NewsletterForm from "../components/NewsletterForm";
import { FaMicrophone, FaImage, FaVideo, FaDownload } from "react-icons/fa";
import { useTranslation } from "../hooks/useTranslation";

const TAB_KEYS = ["publications", "newsletters"];
const DEFAULT_TAB = "publications";

const Publications = () => {
  const { t } = useTranslation();

  // `?tab=newsletters` opens the page straight on the Newsletters tab, so the
  // section can be linked to directly from a newsletter, an email or a post.
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState(() =>
    TAB_KEYS.includes(requestedTab) ? requestedTab : DEFAULT_TAB
  );
  const tabsRef = useRef(null);

  // Keep the tab in step with the URL when the visitor navigates back or
  // forward, or follows another link to the page while already on it.
  useEffect(() => {
    setActiveTab(TAB_KEYS.includes(requestedTab) ? requestedTab : DEFAULT_TAB);
  }, [requestedTab]);

  // A direct link should land on the tabs rather than the hero image, so the
  // newsletters are on screen the moment the page opens.
  useEffect(() => {
    if (!TAB_KEYS.includes(requestedTab) || requestedTab === DEFAULT_TAB) return undefined;
    const timer = window.setTimeout(() => {
      tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
    return () => window.clearTimeout(timer);
    // Runs once per page load; later tab clicks should not yank the page about.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTabChange = (key) => {
    setActiveTab(key);
    const next = new URLSearchParams(searchParams);
    if (key === DEFAULT_TAB) {
      next.delete("tab");
    } else {
      next.set("tab", key);
    }
    setSearchParams(next, { replace: true });
  };

  const newsletterItems = [
    {
      title: "Building Resilience, Together",
      date: "September 2026",
      image: march26quarter,
      url: "https://sh1.sendinblue.com/akfuj3fzwlpfe.html?t=1788433602635",
    },
    {
      title: "Pushing Forward Together",
      date: "March 2026",
      image: march26quarter,
      url: "https://sh1.sendinblue.com/adf0b3fzwlpfe.html?t=1785147349233",
    },
    {
      title: "From Research to Real Impact: Our Latest Milestones and Opportunities",
      date: "September 2025",
      image: realimpact,
      url: "https://info.mailer.pdaghana.com/emails/webview/1470346/156993448141916027",
    },
    {
      title: "Indigenous Knowledge Systems in Evaluation Practice",
      date: "July 2025",
      image: indigenous,
      url: "/assets/documents/Indigenouse-Knowledge-systems-in-Evaluation-Practice.pdf",
    },
    {
      title: "See How Education Is Transforming Lives",
      date: "May 2025",
      image: education,
      url: "https://info.mailer.pdaghana.com/emails/webview/1470346/153556296073741665",
    },
  ];

  return (
    <section
      id="publications"
      className="max-container max-w-full w-full min-h-screen lg:justify-center flex flex-col font-poppins bg-gradient-to-b from-gray-50 to-white"
    >
      {/* Hero Section */}
      <motion.div
        className="relative w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img 
          src={glasses} 
          className="w-full h-[300px] sm:h-[350px] md:h-[450px] lg:h-[500px] object-cover" 
          alt="Publications"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <motion.h1
          className="font-poppins font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white text-center absolute bottom-8 sm:bottom-10 left-0 right-0 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {t("publications.title")}
        </motion.h1>
      </motion.div>

      {/* Tabs */}
      <motion.div
        ref={tabsRef}
        id="newsletters"
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-8 scroll-mt-24"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-wrap gap-4 justify-center">
          {[
            { key: "publications", label: "Publications" },
            { key: "newsletters", label: "Newsletters" },
          ].map((tab) => (
            <motion.button
              key={tab.key}
              onClick={() => handleTabChange(tab.key)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === tab.key
                  ? "bg-orange text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {activeTab === "publications" && (
        <>
          {/* Featured Publication */}
          <motion.div
            className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <motion.div
                className="bg-gradient-to-br from-orange to-orange/85 rounded-2xl p-6 shadow-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img
                  src={galamseyReport}
                  alt="The State of Child Protection in Galamsey-Endemic Communities"
                  className="w-full h-auto rounded-lg"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
              <div>
                <motion.h1
                  className="font-bold text-3xl md:text-4xl mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  THE STATE OF CHILD PROTECTION
                </motion.h1>
                <motion.h2
                  className="text-2xl md:text-3xl mb-4 text-orange"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  in Galamsey-Endemic Communities
                </motion.h2>
                <div className="w-16 h-1 bg-orange mb-5"></div>
                <h3 className="mb-6 text-gray-600 font-semibold">November, 2026</h3>
                <motion.div className="mb-8" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <a
                    href="/assets/documents/The-State-of-Child-Protection-in-Galamsey-Endemic-Communities.pdf"
                    download="The-State-of-Child-Protection-in-Galamsey-Endemic-Communities.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                  >
                    <Button label={`${t("common.download")} >>>`} />
                  </a>
                </motion.div>
                <motion.div
                  className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-6 shadow-md"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="text-gray-700 leading-relaxed">
                    {t("publications.featuredDescription")}
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Book Slider */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <BookSlider />
          </motion.div>

          {/* Filterable Table */}
          <motion.div
            className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <FilterableTable />
          </motion.div>
        </>
      )}

      {activeTab === "newsletters" && (
        <motion.div
          className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-2xl md:text-3xl text-gray-900">Newsletters</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsletterItems.map((item, index) => (
              <motion.a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div className="relative overflow-hidden rounded-xl shadow-lg">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute top-4 right-4 text-right text-white">
                    <p className="font-bold text-3xl leading-none tracking-wide">NEWS</p>
                    <p className="font-semibold text-xl">{item.date}</p>
                  </div>
                  <div className="absolute left-4 right-4 bottom-4">
                    <h3 className="text-white text-xl font-semibold leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      )}

      {/* Media Icons Section */}
      <motion.div
        className="w-full max-w-6xl mx-auto mb-8 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-wrap justify-center gap-6">
          <motion.a
            href="/vodcasts"
            className="w-20 h-20 bg-orange rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaMicrophone className="text-white text-3xl" />
          </motion.a>
          <motion.a
            href="/photos"
            className="w-20 h-20 bg-orange rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaImage className="text-white text-3xl" />
          </motion.a>
          <motion.a
            href="/videos"
            className="w-20 h-20 bg-orange rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaVideo className="text-white text-3xl" />
          </motion.a>
        </div>
      </motion.div>

      {/* Newsletter Section - Fixed spacing */}
      <motion.div
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 mt-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl p-8 md:p-10 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-xl md:text-2xl mb-4 text-gray-800">
                {t("publications.subscribeTitle")}
              </h3>
            </div>
            <div className="flex flex-col">
              <p className="font-bold mb-3 text-gray-800 text-lg">
                {t("publications.subscribeDescription")}
              </p>
              <p className="mb-6 text-gray-700 text-sm leading-relaxed">
                {t("publications.privacyNote")}
              </p>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <NewsletterForm />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Publications;
