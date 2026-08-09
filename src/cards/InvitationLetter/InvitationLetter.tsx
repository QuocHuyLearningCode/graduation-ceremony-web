import { useEffect, useRef, useState } from "react";
import "../shared.css";
import "./InvitationLetter.global.css";
import "./InvitationLetter.css";

export default function InvitationLetter() {
  const [open, setOpen] = useState(false);
  const envelopeRef = useRef<HTMLButtonElement>(null);

  // Khi mở thư, tự cuộn phong bì lên đầu vùng nhìn thấy
  // để không phải kéo tay tìm nội dung bị tràn xuống dưới.
  useEffect(() => {
    if (open) {
      envelopeRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [open]);

  return (
    <section className="invitation-section section-pad" id="invitation">
      <div className="section-heading light">
        <h2>
          Thư <em>mời</em>
        </h2>
        <p>Có một lá thư nhỏ đang chờ bạn mở.</p>
      </div>

      <button
        ref={envelopeRef}
        className={`envelope ${open ? "open" : ""}`}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Đóng thư" : "Mở thư"}
      >
        <div className="envelope-back" />

        <div className="letter">
          <small>GỬI NHỮNG NGƯỜI QUYÊN YÊU QUÝ,</small>

          <h3>Mời bạn đến chung vui!</h3>

          <p>
            Khoảnh khắc Quyên mong chờ cuối cùng cũng sắp đến. Ngày{" "}
            <span className="letter-date">15/08/2026</span> sẽ đánh dấu việc
            Quyên chính thức khép lại hành trình đại học và bắt đầu một chương
            mới của tuổi trẻ.
          </p>

          <p>
            Để đi đến ngày hôm nay, bên cạnh những nỗ lực của bản thân, Quyên
            thật may mắn vì luôn nhận được sự yêu thương, động viên và đồng hành
            từ gia đình, bạn bè cùng những người thân quý.
          </p>

          <p>
            Sau buổi lễ, Quyên sẽ có mặt tại khu vực sảnh hội trường. Quyên rất
            mong được gặp mọi người, cùng trò chuyện và chụp thật nhiều ảnh kỷ
            niệm.
          </p>

          <div className="letter-info">
            <strong>THÔNG TIN LỄ TỐT NGHIỆP</strong>

            <p>
              <b>Thời gian:</b> 08:00 · Thứ Bảy, ngày{" "}
              <span className="letter-date">15/08/2026</span>
            </p>

            <p>
              <b>Địa điểm:</b> Hội trường A, Trường Chính trị tỉnh Đắk Lắk (cơ
              sở 2), phường Phú Yên, tỉnh Đắk Lắk
            </p>
          </div>

          <p>
            Không cần quà cáp hay điều gì cầu kỳ đâu—chỉ cần bạn đến, dành cho
            Quyên một cái ôm và cùng chụp vài tấm ảnh là Quyên vui lắm rồi. Hẹn
            gặp mọi người nhé! ❤️
          </p>

          <strong className="signature">Trần Bích Quyên</strong>
        </div>

        <div className="envelope-front" />
        <div className="envelope-flap" />
        <span className="wax-seal">BQ</span>
        <span className="open-hint">
          {open ? "BẤM ĐỂ ĐÓNG THƯ ✦" : "BẤM ĐỂ MỞ THƯ ✦"}
        </span>
      </button>
    </section>
  );
}
