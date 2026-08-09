import { FormEvent, useEffect, useState } from "react";
import "../shared.css";
import "./Guestbook.css";

import type { Wish } from "../../types";
import { supabase } from "../../lib/supabase";

export default function Guestbook() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadWishes = async () => {
      setLoading(true);
      setErrorMessage("");

      const { data, error } = await supabase
        .from("wishes")
        .select(
          "id, name, relationship, attendance, guests, message, created_at",
        )
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Không tải được lời chúc:", error);
        setErrorMessage("Chưa tải được lời chúc.");
      } else {
        setWishes((data ?? []) as Wish[]);
      }

      setLoading(false);
    };

    void loadWishes();
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitting) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newWish = {
      name: String(formData.get("name") ?? "").trim() || "Người bạn bí mật",

      relationship:
        String(formData.get("relationship") ?? "").trim() || "Bạn bè",

      attendance: String(formData.get("attendance") ?? "") || "maybe",

      guests: Number(formData.get("guests") ?? 1),

      message:
        String(formData.get("message") ?? "").trim() || "Chúc mừng tốt nghiệp!",
    };

    setSubmitting(true);
    setSent(false);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("wishes")
      .insert(newWish)
      .select("id, name, relationship, attendance, guests, message, created_at")
      .single();

    if (error) {
      console.error("Không gửi được lời chúc:", error);
      setErrorMessage("Chưa gửi được lời chúc. Bạn thử lại nhé!");
      setSubmitting(false);
      return;
    }

    setWishes((currentWishes) => [data as Wish, ...currentWishes]);

    form.reset();
    setSubmitting(false);
    setSent(true);

    window.setTimeout(() => {
      setSent(false);
    }, 4000);
  };

  return (
    <section className="guestbook-section section-pad" id="guestbook">
      <div className="section-heading">
        <h2>
          Sổ <em>lưu bút</em>
        </h2>

        <p>
          Gửi Quyên một lời nhắn để ngày vui này có thêm một kỷ niệm thật đẹp.
        </p>
      </div>

      <div className="guestbook-layout">
        <form className="wish-form" onSubmit={submit}>
          <label>
            Họ và tên
            <input
              name="name"
              required
              maxLength={80}
              placeholder="Tên của bạn..."
            />
          </label>

          <label>
            Mối quan hệ
            <input
              name="relationship"
              maxLength={60}
              placeholder="Bạn học, đồng nghiệp, người thân..."
            />
          </label>

          <fieldset>
            <legend>Bạn sẽ tham dự chứ?</legend>

            <label>
              <input type="radio" name="attendance" value="yes" required /> Mình
              sẽ đến
            </label>

            <label>
              <input type="radio" name="attendance" value="maybe" /> Có thể
            </label>

            <label>
              <input type="radio" name="attendance" value="no" /> Tiếc quá, mình
              bận
            </label>
          </fieldset>

          <label>
            Số người tham dự
            <input
              name="guests"
              type="number"
              min="1"
              max="10"
              defaultValue="1"
            />
          </label>

          <label className="full-field">
            Lời chúc
            <textarea
              name="message"
              required
              maxLength={500}
              rows={5}
              placeholder="Viết vài lời cho Quyên nhé..."
            />
          </label>

          <button className="send-wish" type="submit" disabled={submitting}>
            {submitting ? "Đang gửi..." : "Gửi lời chúc"}

            {!submitting && <span> ♥</span>}
          </button>

          {sent && (
            <div className="sent-message">
              Đã gửi rồi! Cảm ơn bạn nhiều lắm ✦
            </div>
          )}

          {errorMessage && (
            <div className="error-message" role="alert">
              {errorMessage}
            </div>
          )}
        </form>

        <div className="wish-preview">
          <span className="wish-preview-label">LỜI CHÚC MỚI NHẤT</span>

          {loading && <p>Đang tải lời chúc...</p>}

          {!loading && wishes.length === 0 && (
            <p>Chưa có lời chúc nào. Hãy là người đầu tiên nhé!</p>
          )}

          {!loading &&
            wishes.slice(0, 3).map((wish) => (
              <article className="wish-bubble" key={wish.id}>
                <p>“{wish.message}”</p>
                <strong>{wish.name}</strong>
                <small>{wish.relationship}</small>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}
