import Hero from "./cards/Hero/Hero";
import GraduationCalendar from "./cards/GraduationCalendar/GraduationCalendar";
import MemoryAlbum from "./cards/MemoryAlbum/MemoryAlbum";
import InvitationLetter from "./cards/InvitationLetter/InvitationLetter";
import Guestbook from "./cards/Guestbook/Guestbook";
import Location from "./cards/Location/Location";
import Ending from "./cards/Ending/Ending";

export default function App() {
  return (
    <>
      <Hero />
      <GraduationCalendar />
      <MemoryAlbum />
      <InvitationLetter />
      <Guestbook />
      <Location />
      <Ending />
    </>
  );
}
