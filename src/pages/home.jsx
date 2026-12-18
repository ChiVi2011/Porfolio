// import Image from "../assets/1.png";
import Img5 from "../assets/5.png";
import "../styles/Home.css";
import Atropos from "atropos/react";
import "atropos/css";
import { AnimatePresence, motion } from "motion/react";
import Waves from "../components/Waves/Waves";
import { useState, useEffect } from "react";
import Lanyard from "../components/Lanyard";
export default function Home() {
  const jobTile = [
    { tile: "Frontend Developer" },
    { tile: "UI/UX Designer" },
    { tile: "E-Learning Specialist" },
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
  //Set diều kiện mở khóa
  useEffect(() => {
    document.body.classList.toggle("scroll-locked", !isUnlocked); // Thêm lớp class "scroll-locked"
    return () => document.body.classList.remove("scroll-locked"); // Xóa lớp class "scroll-locked"
  }, [isUnlocked]);
  return (
    <>
      <div className="homeContainer">
        <AnimatePresence>
          {!isUnlocked && (
            <motion.div
              className="lanyardGate"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              <div>
                <Lanyard
                  frontImage={Img5}
                  backImage="/card-back.png"
                  strapImage="/band.png"
                  imageFit="cover"
                  cardColor="#ffffff"
                  orientation="portrait"
                  finish="glossy"
                  cornerRadius={0.3} // Góc bo của thẻ
                  size={0.38} // Tỷ lệ kích thước thẻ theo chiều cao khung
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
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <section className="home" id="home">
            <div
              className="homeWaves"
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 0,
                pointerEvents: "none",
              }}
            >
              <Waves
                lineColor="#ffffff"
                spacing={12}
                amplitude={28}
                twist={1}
                speed={1.6}
                mouseRadius={175}
                mouseStrength={1}
                accentColor="#ecd7ffc8"
                lineStyle="dashed"
                rotation={1}
              />
            </div>
            <div className="homeIntro">
              <p>👋 Xin chào! Mình là</p>
              <h2>NGUYỄN CHÍ VĨ</h2>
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
              <AnimatePresence mode="wait">
                <motion.h2
                  key={activeJob}
                  initial={{
                    opacity: 0,
                    y: "100%",
                  }}
                  animate={{
                    opacity: 1,
                    y: "0%",
                  }}
                  exit={{
                    opacity: 0,
                    y: "-100%",
                  }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {jobTile[activeJob].tile}
                </motion.h2>
              </AnimatePresence>
            </div>
          </section>
        </motion.section>
      </div>
    </>
  );
}
