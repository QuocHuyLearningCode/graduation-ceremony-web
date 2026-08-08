import { useEffect, useState } from "react";
import Hero from "./cards/Hero/Hero";
import GraduationCalendar from "./cards/GraduationCalendar/GraduationCalendar";
import MemoryAlbum from "./cards/MemoryAlbum/MemoryAlbum";
import InvitationLetter from "./cards/InvitationLetter/InvitationLetter";
import Guestbook from "./cards/Guestbook/Guestbook";
import Location from "./cards/Location/Location";
import Ending from "./cards/Ending/Ending";
import type { Wish } from "./types";
import "./components/sections.css";

const sampleWishes: Wish[] = [
  {
    id: 1,
    name: "Minh Anh",
    relationship: "Bạn đại học",
    attendance: "yes",
    guests: 1,
    message: "Chúc Quyên luôn rực rỡ trên hành trình mới nhé!",
  },
  {
    id: 2,
    name: "Gia đình",
    relationship: "Người thân",
    attendance: "yes",
    guests: 2,
    message: "Tự hào về con rất nhiều. Chúc mừng cô tân cử nhân!",
  },
  {
    id: 3,
    name: "Một người bạn",
    relationship: "Bạn bè",
    attendance: "maybe",
    guests: 1,
    message: "Cuối cùng cũng tới ngày này rồi, chúc mừng Quyên nha!",
  },
];

export default function App() {
  const [wishes, setWishes] = useState<Wish[]>(sampleWishes);
  useEffect(() => {
    const saved = localStorage.getItem("graduation-wishes");
    if (saved)
      try {
        setWishes(JSON.parse(saved));
      } catch {
        /* giữ dữ liệu mẫu */
      }
  }, []);
  const addWish = (wish: Wish) => {
    setWishes((current) => {
      const next = [wish, ...current];
      localStorage.setItem("graduation-wishes", JSON.stringify(next));
      return next;
    });
  };
  return (
    <>
      <Hero />
      <GraduationCalendar />
      <MemoryAlbum />
      <InvitationLetter />
      <Guestbook wishes={wishes} addWish={addWish} />
      <Location />
      <Ending />
    </>
  );
}
