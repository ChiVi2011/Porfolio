// import Image from "../assets/1.png";
import Img5 from "../assets/5.png";
import "../styles/Home.css";
import Atropos from "atropos/react";
import "atropos/css";
import { AnimatePresence, motion } from "motion/react";
import Waves from "../components/Waves/Waves";
import { useState, useEffect, useRef } from "react";
import Lanyard from "../components/Lanyard";
import AOS from "aos";
import "aos/dist/aos.css";

const jobTitleVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.026,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.16, ease: "easeOut" },
  },
};

const jobCharVariants = {
  hidden: {
    opacity: 0,
    y: 16,
    scale: 0.92,
    filter: "blur(8px)",
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: "blur(6px)",
    transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
  },
};

// Kích thước thẻ treo trước khi vào Home:
// - Mặc định 0.38 theo chiều cao khung
// - Tablet / iPad nằm ngang (vd. iPad 11" 1194×834): tăng lên 0.46 để thẻ to và cân khung hình hơn
const GATE_CARD_SIZE_DEFAULT = 0.38;
const GATE_CARD_SIZE_TABLET_LANDSCAPE = 0.46;
const GATE_TABLET_LANDSCAPE_QUERY =
  "(min-width: 600px) and (max-width: 1366px) and (orientation: landscape)";

const getGateCardSize = () =>
  typeof window !== "undefined" &&
  window.matchMedia(GATE_TABLET_LANDSCAPE_QUERY).matches
    ? GATE_CARD_SIZE_TABLET_LANDSCAPE
    : GATE_CARD_SIZE_DEFAULT;

export default function Home() {
  const jobTile = [
    { tile: "Frontend Developer" },
    { tile: "UI/UX Designer" },
    { tile: "E-Learning" },
  ];
  // Tạo biến thiết lập amination text jobs
  const [activeJob, setActiveJob] = useState(0);
  // Set thời gian xuất hiện tilte Job
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveJob((prev) => (prev + 1) % jobTile.length);
    }, 5000);

    return () => clearTimeout(timer);
  }, [activeJob, jobTile.length]);

  // Chạy hiệu ứng Lanyard để người dùng mở khóa home page
  //Khởi tạo biến mở khóa
  const [isUnlocked, setIsUnlocked] = useState(false);
  // Chỉ chạy hiệu ứng xuất hiện của home sau khi tấm chắn đã mở xong
  const [revealed, setRevealed] = useState(false);
  // Tự đổi kích thước thẻ khi xoay ngang/dọc hoặc đổi kích thước cửa sổ
  const [gateCardSize, setGateCardSize] = useState(getGateCardSize);
  useEffect(() => {
    const query = window.matchMedia(GATE_TABLET_LANDSCAPE_QUERY);
    const syncGateCardSize = () =>
      setGateCardSize(
        query.matches
          ? GATE_CARD_SIZE_TABLET_LANDSCAPE
          : GATE_CARD_SIZE_DEFAULT,
      );
    syncGateCardSize();
    query.addEventListener?.("change", syncGateCardSize);
    return () => query.removeEventListener?.("change", syncGateCardSize);
  }, []);
  //Set diều kiện mở khóa
  useEffect(() => {
    document.body.classList.toggle("scroll-locked", !isUnlocked); // Thêm lớp class "scroll-locked"
    return () => document.body.classList.remove("scroll-locked"); // Xóa lớp class "scroll-locked"
  }, [isUnlocked]);
  // Khởi tạo AOS một lần
  useEffect(() => {
    AOS.init();
  }, []);
  // Khi home đã hiện ra thì mới kích hoạt các phần tử data-aos
  useEffect(() => {
    if (revealed) AOS.refreshHard();
  }, [revealed]);

  // Hiệu ứng "wow": đèn rọi theo con trỏ + parallax nhẹ cho tiêu đề/nhân vật.
  // Chỉ chạy khi có chuột và người dùng không bật chế độ giảm chuyển động.
  const homeRef = useRef(null);
  useEffect(() => {
    const home = homeRef.current;
    if (!home) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const noHover = window.matchMedia("(hover: none)").matches;
    if (reduceMotion || noHover) return;

    let frame = 0;
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight * 0.45;

    const update = () => {
      frame = 0;
      const homeRect = home.getBoundingClientRect();
      const title = home.querySelector(".title_porfolio h1");

      // Toạ độ đèn rọi so với khung Home
      home.style.setProperty("--mx", `${pointerX - homeRect.left}px`);
      home.style.setProperty("--my", `${pointerY - homeRect.top}px`);

      // Toạ độ vệt gradient chạy theo chuột trên chữ PORTFOLIO
      if (title) {
        const titleRect = title.getBoundingClientRect();
        home.style.setProperty("--tx", `${pointerX - titleRect.left}px`);
        home.style.setProperty("--ty", `${pointerY - titleRect.top}px`);
      }

      // Parallax: -1 -> 1 theo vị trí chuột
      home.style.setProperty("--nx", (pointerX / window.innerWidth - 0.5) * 2);
      home.style.setProperty("--ny", (pointerY / window.innerHeight - 0.5) * 2);
    };

    const onPointerMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="homeContainer">
        <AnimatePresence onExitComplete={() => setRevealed(true)}>
          {!isUnlocked && (
            <motion.div
              className="lanyardGate"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              {/* Khung bao phủ kín .lanyardGate để canvas chiếm toàn bộ viewport
                  (thiếu height: 100% thì canvas bị co còn nửa chiều cao, thẻ nhỏ đi) */}
              <div className="lanyardStage">
                <Lanyard
                  frontImage={Img5}
                  backImage="/card-back.png"
                  strapImage="/band.png"
                  imageFit="cover"
                  cardColor="#ffffff"
                  orientation="portrait"
                  finish="glossy"
                  cornerRadius={0.3} // Góc bo của thẻ
                  size={gateCardSize} // Tỷ lệ kích thước thẻ theo chiều cao khung
                  anchor="center"
                  strapLength={0.5} // chiều dài dây
                  strapColor="#ffffff"
                  strapWidth={0.65} // Độ rộng bản dây
                  metal="silver"
                  gravity={0.9} // Trọng lực rơi (0 -> 3)
                  damping={0.5} // Độ hãm dao động (0 -> 1)
                  elasticity={0.35} // Độ căng và độ nảy của dây (0 -> 1)
                  breeze={0.2} // Lực gió đung đưa (0 -> 1)
                  interactive
                  intro
                  onUnlock={() => setIsUnlocked(true)}
                  unlockThreshold={100}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <section
            ref={homeRef}
            className="home"
            id="home"
            data-revealed={revealed}
          >
            {/* Lớp trang trí nền: lưới chấm, quầng sáng, đốm bay và đèn rọi theo chuột
                (CSS: .homeBackdrop trong Home.css). aria-hidden để trình đọc màn hình bỏ qua. */}
            <div className="homeBackdrop" aria-hidden="true">
              <span className="homeOrb homeOrb1" />
              <span className="homeOrb homeOrb2" />
              <span className="homeOrb homeOrb3" />
              <span className="homeSpark homeSpark1" />
              <span className="homeSpark homeSpark2" />
              <span className="homeSpark homeSpark3" />
              <span className="homeSpark homeSpark4" />
              <span className="homeSpark homeSparkStar homeSpark5" />
              <span className="homeSpark homeSparkStar homeSpark6" />
              <span className="homeSpotlight" />
            </div>
            {/* Tiêu đề nền cỡ lớn nằm trên cùng, tên + chức danh nằm bên dưới (CSS: .title_porfolio trong Home.css).
                Đã sửa lỗi chính tả PORFOLIO -> PORTFOLIO.
                data-text dùng cho 2 lớp hiệu ứng (vệt sáng quét + gradient theo con trỏ) trong CSS. */}
            <div className="title_porfolio">
              <h1 data-text="PORTFOLIO">PORTFOLIO</h1>
            </div>
            <div
              className="homeIntro"
              data-aos={revealed ? "fade-right" : undefined}
            >
              <p>Xin chào! mình là</p>
              <h2>NGUYỄN CHÍ VĨ</h2>
              {/* <span className="homeIntroLine" aria-hidden="true" /> */}
            </div>

            <div className="image">
              <Atropos
                className="characterAtropos"
                activeOffset={20}
                shadow={false}
                highlight={false}
                rotateXMax={5}
                rotateYMax={5}
                duration={400}
              >
                <img src={Img5} alt="Ảnh đại diện" />
              </Atropos>
            </div>

            <div className="homeTitleJob">
              <p className="homeJobKicker">A Creative</p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.h2
                  className="homeJobTitle"
                  key={activeJob}
                  variants={jobTitleVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  aria-label={jobTile[activeJob].tile}
                >
                  <span className="homeJobText" aria-hidden="true">
                    {Array.from(jobTile[activeJob].tile).map((char, index) => (
                      <motion.span
                        className="homeJobChar"
                        key={`${activeJob}-${index}`}
                        variants={jobCharVariants}
                      >
                        <span className="homeJobGlyph">
                          {char === " " ? "\u00A0" : char}
                        </span>
                      </motion.span>
                    ))}
                  </span>
                </motion.h2>
              </AnimatePresence>
            </div>
          </section>
        </motion.section>
      </div>
    </>
  );
}
