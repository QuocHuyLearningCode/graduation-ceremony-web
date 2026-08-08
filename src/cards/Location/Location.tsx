const mapUrl =
  "https://maps.google.com/maps?q=H%E1%BB%99i%20tr%C6%B0%E1%BB%9Dng%20Tr%C6%B0%E1%BB%9Dng%20Ch%C3%ADnh%20tr%E1%BB%8B%20t%E1%BB%89nh%20%C4%90%E1%BA%AFk%20L%E1%BA%AFk%20C%C6%A1%20s%E1%BB%9F%202&z=16&output=embed";

const directionsUrl = "https://maps.app.goo.gl/8RAB4LUoHzCkWWQL8";

export default function Location() {
  return (
    <section className="location-section section-pad" id="location">
      <div className="section-heading">
        <h2>
          Địa <em>điểm</em>
        </h2>
        <p>Hẹn gặp bạn tại nơi Quyên sẽ nhận tấm bằng thật đặc biệt này.</p>
      </div>
      <div className="location-layout">
        <div className="venue-photo">
          <iframe
            src={mapUrl}
            title="Hội trường Trường Chính trị tỉnh Đắk Lắk (Cơ sở 2)"
            width="100%"
            height="100%"
            frameBorder="0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          {/* <a href={directionsUrl} target="_blank" rel="noreferrer">
            <span>Mở Google Maps ↗</span>
          </a> */}
        </div>
        <div className="location-info">
          <span className="map-pin">♥</span>
          <small>HỘI TRƯỜNG</small>
          <h3>Trường Chính trị Tỉnh Đắk Lắk (Cơ sở 2)</h3>
          <p>01 Nguyễn Lương Bằng, Tân Lập, Đắk Lắk</p>
          <div className="parking-note">
            <strong>Vị trí gửi xe</strong>
            <p>Đi vào cổng chính, rẽ phải.</p>
          </div>
          <div className="meeting-note">
            <strong>Điểm gặp nhau</strong>
            <p>Sảnh trước Hội trường.</p>
          </div>
          <a
            className="direction-button"
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Chỉ đường ngay <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
