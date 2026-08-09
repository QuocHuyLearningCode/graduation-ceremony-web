import "./Ending.global.css";
import "./Ending.css";

export default function Ending() {
  return (
    <section className="ending-section" id="thank-you">
      <div className="ending-photo" />
      <div className="ending-overlay" />
      <div className="ending-copy">
        <h2>
          Cảm ơn bạn đã là một phần
          <br />
          trong hành trình của mình.
        </h2>
        <p>Một chương khép lại, nhưng rất nhiều điều đẹp đẽ đang bắt đầu.</p>
        <strong className="ending-signature">Trần Bích Quyên</strong>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Quay lại đầu trang ↑
        </button>
      </div>
      <div className="flying-caps" aria-hidden="true">
        <i>🎓</i>
        <i>🎓</i>
        <i>🎓</i>
        <i>✦</i>
      </div>
    </section>
  );
}
