# Graduation Ceremony · Trần Bích Quyên

Dự án React + Vite cho thiệp mời tốt nghiệp.

## Chạy trên máy

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Mốc đếm ngược hiện tại: **08:00 ngày 15/08/2026 (UTC+7)**.

## Sửa từng card

Mỗi card nằm trong một file riêng ở `src/cards`:

- `Hero/Hero.tsx` — màn hình mở đầu
- `GraduationCalendar/GraduationCalendar.tsx` — lịch tốt nghiệp
- `MemoryAlbum/MemoryAlbum.tsx` — album kỷ niệm
- `InvitationLetter/InvitationLetter.tsx` — thư mời
- `Guestbook/Guestbook.tsx` — sổ lưu bút
- `EventTimeline/EventTimeline.tsx` — lịch trình sự kiện
- `Location/Location.tsx` — địa điểm
- `Ending/Ending.tsx` — kết thiệp

`src/App.tsx` chỉ có nhiệm vụ ghép các card theo thứ tự. CSS dùng chung nằm ở
`src/components/sections.css`; riêng card lịch có CSS tại
`src/cards/GraduationCalendar/GraduationCalendar.css`.
