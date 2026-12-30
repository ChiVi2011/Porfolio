import { useState, useEffect } from "react";
import "../styles/Navbar.css";
import Logo from "../assets/favicon/android-chrome-192x192.png";
import BubbleMenu from "./BubbleMenu";
import { ArrowDownToLine } from "lucide-react";
const navMenu = [
  { href: "#home" },
  { label: "Về Tôi", href: "#about" },
  { label: "Kỹ Năng", href: "#skill" },
  { label: "Dự Án", href: "#project" },
  // { label: "Chứng Chỉ", href: "#certificate" },
  { label: "CV", href: "#CV", icons: ArrowDownToLine },
];
// Tạo số ngẫu nhiên trong khoảng [min, max] → mỗi lần tải trang menu xếp khác nhau
const random = (min, max) => Math.round(min + Math.random() * (max - min));
const bubbleItems = navMenu.map((item) => ({
  ...item,
  ariaLabel: item.label,
  rotation: random(-5, 5), // góc nghiêng (độ) – để nhỏ cho khỏi chạm nhau
  offsetX: random(0, 40), // lệch ngang (px) – dùng margin nên không bị chồng
  offsetY: random(0, 16), // lệch dọc (px)
  hoverStyles: {
    bgColor: "#3b82f6",
    textColor: "#ffffff",
  },
}));
export default function Navbar() {
  // Tạp biến activeMenu thêm class active
  const [activeMenu, setActiveMenu] = useState();

  //Thiết lập theo dõi các thẻ a
  useEffect(() => {
    // Tìm các thẻ NavMenu đã khai báo phía trên
    const sections = navMenu
      .map((item) => document.querySelector(item.href)) // Tìm các thẻ có id NavMenu
      .filter(Boolean); // Loại bỏ các phần tử không tìm thấy

    const observer = new IntersectionObserver( //IntersectionObserver: phát hiện section đi vào hoặc ra khỏi vùng quan sát.
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          setActiveMenu(`#${visibleSections[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="container">
        <div className="mobile-navbar">
          <BubbleMenu
            logo={<img src={Logo} alt="Logo" />}
            items={bubbleItems}
            menuAriaLabel="Toggle navigation"
            menuBg="#ffffff"
            useFixedPosition={true}
            animationEase="back.out(1.5)"
            animationDuration={0.5}
            staggerDelay={0.12}
          />
        </div>
        <nav className="navbar" data-aos="fade-down">
          <div className="logo">
            <a href="#home">
              <img src={Logo} alt="" />
            </a>
          </div>
          <div className="navMenu" data-aos="fade-down">
            {navMenu.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeMenu === item.href ? "active" : ""}
                onClick={() => setActiveMenu(item.href)}
              >
                {item.icons && <item.icons size={16} />}
                {item.label}
              </a>
            ))}
            {/* <button className="btn">Contact</button> */}
          </div>
        </nav>
      </div>
    </>
  );
}
