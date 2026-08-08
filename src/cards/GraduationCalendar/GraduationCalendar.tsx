import "./GraduationCalendar.css";

const weekdays = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const days = Array.from({ length: 36 }, (_, index) =>
  index < 5 ? null : index - 4,
);
const calendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=L%E1%BB%85%20t%E1%BB%91t%20nghi%E1%BB%87p%20Tr%E1%BA%A7n%20B%C3%ADch%20Quy%C3%AAn&dates=20260815T010000Z/20260815T043000Z&details=C%C3%B9ng%20Quy%C3%AAn%20l%C6%B0u%20l%E1%BA%A1i%20ng%C3%A0y%20t%E1%BB%91t%20nghi%E1%BB%87p%20th%E1%BA%ADt%20%C4%91%E1%BA%B7c%20bi%E1%BB%87t!&location=%C4%90%E1%BA%A1i%20h%E1%BB%8Dc%20Qu%E1%BB%91c%20gia%20TP.HCM&ctz=Asia%2FHo_Chi_Minh";

export default function GraduationCalendar() {
  return (
    <section className="calendar-section section-pad" id="calendar">
      <div className="section-heading">
        <h2>
          Lịch <em>tốt nghiệp</em>
        </h2>
        <p>Khoanh lại ngày này nhé—Quyên rất mong được gặp bạn!</p>
      </div>
      <div className="calendar-layout">
        <div className="calendar-card">
          <div className="calendar-top">
            <small>THÁNG</small>
            <strong>08</strong>
            <span>2026</span>
          </div>
          <div className="calendar-grid">
            {weekdays.map((day) => (
              <b key={day}>{day}</b>
            ))}
            {days.map((day, index) =>
              day === 15 ? (
                <button
                  className="graduate-day"
                  key={index}
                  type="button"
                  aria-label="Ngày tốt nghiệp 15 tháng 8"
                >
                  <span>15</span>
                  <i>
                    <svg
                      viewBox="0 0 24 24"
                      width="34"
                      height="34"
                      fill="currentColor"
                    >
                      <path d="M12 21s-6.7-4.35-9.3-8.1C.8 10.1 1.4 6.6 4.4 5.1c2.2-1.1 4.6-.3 6 1.6.4.5.9 1.2 1.6 1.2s1.2-.7 1.6-1.2c1.4-1.9 3.8-2.7 6-1.6 3 1.5 3.6 5 1.7 7.8C18.7 16.65 12 21 12 21z" />
                    </svg>
                  </i>
                  <em>08:00 · Lễ tốt nghiệp</em>
                </button>
              ) : (
                <span
                  className={!day ? "empty-day" : "calendar-day"}
                  key={index}
                >
                  {day}
                </span>
              ),
            )}
          </div>
        </div>
        <aside className="calendar-note">
          <span className="note-heart">♥</span>
          <small>THỨ BẢY</small>
          <h3>
            15 tháng 08
            <br />
            năm 2026
          </h3>
          <p>
            <strong>08:00 – 11:30</strong>
            <br />
            Hội trường Trường Chính trị tỉnh Đắk Lắk (Cơ sở 2)
          </p>
          <a href={calendarUrl} target="_blank" rel="noreferrer">
            + Thêm vào Google Calendar
          </a>
        </aside>
      </div>
    </section>
  );
}
