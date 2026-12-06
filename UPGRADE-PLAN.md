# Manokara: rà soát và phương án nâng cấp (06/12/2026)

Đối chiếu với commit `db5d800` (Add named playlists to the song library). Mình đọc code, tài liệu và chạy thử app ở local: tìm bài trên YouTube → Song Editor → tìm lyric → thêm vào setlist → phát → Lyrics preview → Overlay Studio (Playlist và Lyrics).

---

## 1. Tóm tắt hiện trạng

### Kiến trúc

| Lớp | Thành phần | Ghi chú |
|---|---|---|
| Frontend | React 18 + Vite (`src/`), build ra `outputs/manokara-react.js` | `manokara-controller.js` (≈1.850 dòng) vẫn là "bộ não" điều phối; React chỉ làm view qua `feature-runtime` |
| Renderer OBS | Trang HTML độc lập: `manokara-obs.html`, `manokara-playlist.html`, `manokara-folia.html`, `lyrics-view` | Không phụ thuộc React, nhận dữ liệu qua SSE relay |
| Effect lyric | 8 effect CSS (`manokara-effects.js`), Classic karaoke, JIZURA (bundle vendor 2,1 MB đã minify), 12 mode Folia (bundle Pixi đã build sẵn) | JIZURA và Folia là code bên thứ ba đã build, gần như không chỉnh được |
| Backend | Python Starlette (`server/`): session/room, relay SSE, tìm YouTube (yt-dlp), stream fallback, tìm lyric | SQLite chỉ giữ room/credential; **toàn bộ setlist và thư viện nằm trong trình duyệt** (localStorage + IndexedDB) |
| Nguồn lyric | LRCLIB, NetEase (YRC), Zing MP3 (word), QQ qua Better Lyrics (QRC), AMLL TTML, Musixmatch (cần key) | Tất cả chuẩn hóa về Enhanced LRC + tag `mk-end` |
| Overlay | Schema v1 cố định: 1 lyric viewport + 3 block playlist (Now / List / Next), 6 theme, 4 font | Server validate **đúng từng key** → muốn thêm gì cũng phải đổi schema |

Nhìn chung, nền kỹ thuật của app ổn: clock dùng chung, relay có lease, test khá đầy đủ, chú ý bảo mật (CSP, token chỉ đọc). Những hạn chế bạn nêu chủ yếu nằm ở **mô hình sản phẩm**: app giả định người dùng chuẩn bị bài trước, và lyric phải khớp sẵn với beat.

### Luồng hiện tại (đã chạy thử)

```
Gõ tên bài ở header → chọn video → Song Editor bật lên
 → gõ lại tên để tìm lyric → bấm Find lyrics → tự chọn 1 kết quả
 → (Romaji, offset, key nếu cần) → Add to setlist → bấm Play
```

Để hát một bài mất khoảng 6–8 thao tác, và phần lyric luôn cần người dùng tự quyết.

---

## 2. Lỗi và điểm vướng gặp khi chạy thử

| # | Vấn đề | Vị trí | Mức độ |
|---|---|---|---|
| B1 | Ô tìm lyric bị **trống** khi tên video bắt đầu bằng `【カラオケ】`, `[Karaoke]`, `(Beat)`… Regex `title.replace(/\s*[\(\[【].*$/, '')` xóa từ dấu ngoặc **đầu tiên** đến hết chuỗi, nên `【カラオケ】Lemon / 米津玄師` thành chuỗi rỗng | `src/manokara-controller.js:1775` và `:968` | Cao: gặp ở rất nhiều video karaoke tiếng Nhật |
| B2 | Song title giữ nguyên tên video thô (`【カラオケ】Lemon / 米津玄師`), không tách tên bài / ca sĩ, nên playlist overlay hiện cả chữ "カラオケ" | luồng `chooseYoutubeVideo` | Trung bình |
| B3 | Kết quả lyric đầu tiên khớp thời lượng **chính xác** (4:23 = 4:23) nhưng app vẫn bắt chọn tay | Song Editor | Trung bình (UX) |
| B4 | Đóng Song Editor xong, focus quay lại ô tìm kiếm và **dropdown YouTube tự mở lại** che màn hình | `YoutubeSearch` + modal focus restore | Thấp, nhưng gây khó chịu |
| B5 | Backend dùng f-string chứa backslash (`server/schemas/ttml.py:198`), chỉ chạy được trên Python ≥ 3.12. Máy chỉ có 3.11 thì server crash ngay khi khởi động | `ttml.py` | Thấp (tách biến ra là xong), nhưng làm hỏng lần chạy đầu |
| B6 | Thư viện bài hát chỉ nằm trong IndexedDB của **một origin + một profile**; không có export/backup. Xóa dữ liệu trình duyệt hoặc đổi port là mất hết | `persistence` | Cao về rủi ro dữ liệu |

## 3. Review UX/UI

**Điểm tốt**
- Giao diện tối gọn, đẹp, nhất quán (Geist + Phosphor); có tour hướng dẫn và song ngữ.
- Lyrics preview ngay trên Stage, dùng chung renderer với OBS.
- Overlay Studio có kéo thả, 8 handle, undo/redo, preset thumbnail render thật.

**Điểm yếu**
1. **Màn Karaoke quá dày**: ở 1440px có 4 cột (Setlist, Stage, OBS output, Live lyrics). Phần OBS (URL, effect, font, centre-free…) chiếm cả một cột cố định, kể cả khi người dùng chỉ hát chứ không livestream. Thiết lập "một lần" đang chiếm chỗ của thao tác "mỗi bài".
2. **Song Editor là cửa bắt buộc**: muốn hát phải qua form có link, title, start/end, lyric, romaji, key, offset. Phù hợp cho người kỹ tính, nhưng nặng với người chỉ muốn hát ngay.
3. **Đồng bộ lyric bằng số**: chỉ có ±0.5s hoặc gõ offset theo giây. Người dùng không biết beat lệch bao nhiêu.
4. **Trùng lặp điều khiển**: nút Key ở header và cụm Key − 0 + ở player; "Edit lyric layout" ở Karaoke và tab Lyrics ở Overlay.
5. **Không có trạng thái "bài này đã sẵn sàng chưa"** trước khi phát: lyric có khớp beat không, có word timing không, video có nhúng được không.
6. **Overlay Studio** là trình chỉnh vị trí 3 block, chưa phải trình thiết kế (xem mục 4.5).

---

## 4. Phương án cho từng hạn chế

### 4.1 Nguồn nhạc và độ khớp beat ↔ lyric (vấn đề gốc)

LRC trên LRCLIB, NetEase… được canh theo **bản thu gốc**. Beat YouTube do người dùng tự làm thường có intro dài/ngắn khác, cắt đoạn hoặc lệch tempo, nên một offset cố định là không đủ. Đề xuất 4 lớp, từ rẻ đến đắt:

**A. Chấm điểm beat trước khi phát (rẻ, làm ngay)**
- Khi có cả video và lyric, so `duration video` với `length` của LRC và mốc dòng cuối. Hiện huy hiệu: ✅ *Khớp* (lệch ≤ 2s), ⚠️ *Có thể lệch intro* (lệch 2–15s), ❌ *Khác bản phối*.
- Khi tìm YouTube, xếp hạng lại kết quả theo độ khớp thời lượng với lyric đã có, ưu tiên kênh "Off Vocal / Instrumental" chính chủ.

**B. Tap-sync (rẻ, giải quyết khoảng 70% trường hợp)**
- Nút **"Chạm khi câu đầu bắt đầu"**: một chạm cho ra offset toàn bài.
- **Hai chạm** (câu đầu + một câu gần cuối): tính được offset + hệ số co giãn tempo (biến đổi tuyến tính), xử lý được beat bị đổi tốc độ.
- **Neo nhiều điểm** (chạm ở đầu mỗi đoạn): biến đổi tuyến tính từng khúc (piecewise-linear warp), xử lý được beat cắt bớt điệp khúc hoặc đổi intro/bridge. Lưu dạng `[mk-warp:t1>t1',t2>t2',…]` trong LRC để đi qua mọi đường relay hiện có mà không đổi DB.

**C. Kho đồng bộ cộng đồng theo `videoId` (trung bình, cần backend)**
- Khi ai đó căn xong một bài (lyric nguồn + offset/warp) cho video X, server lưu `videoId → {lyricSource, lyricId, warp, votes}`.
- Người sau tìm cùng video thì **có ngay** lyric đã căn. Đây cũng là nền cho mục 4.4 (tìm là hát được).
- Cần: bảng SQLite mới, vote/report, giới hạn tốc độ. Chỉ lưu metadata và timing, không lưu lời bài hát, để giảm rủi ro bản quyền (lời được lấy lại từ provider khi dùng).

**D. Tự căn bằng âm thanh (đắt, chất lượng cao nhất)**
- Server đã có yt-dlp + FFmpeg. Quy trình: lấy audio của beat + audio bản gốc (MV chính chủ tìm theo title/artist) → trích **chroma features** → **DTW** (`librosa.sequence.dtw` hoặc `synctoolbox`) → đường warp → ánh xạ timestamp LRC sang beat. Chroma bám hòa âm nên beat không lời vẫn so được với bản có lời.
- Kết quả đưa vào kho (C) để mỗi cặp beat/lyric chỉ phải tính một lần.
- Chi phí: vài giây CPU mỗi bài, cần hàng đợi job. Rủi ro: tải audio YouTube phía server vướng ToS, nên đặt sau cờ cấu hình như `MANOKARA_YTDLP_ENABLED` hiện tại.
- (Tùy chọn xa hơn) Tách giọng bằng **Demucs** từ bản gốc để tự tạo beat khớp 100% với LRC. Tốn GPU và rủi ro bản quyền cao hơn; chỉ nên là tính năng self-host.

### 4.2 Nguồn lyric

1. **Thêm provider**:
   - **Kugou (KRC)**: có word timing, phủ rất tốt nhạc Hoa, dùng nhiều trong các tool lyric.
   - **Musixmatch richsync**: có word timing; adapter đã có, cần hướng dẫn lấy key.
   - Với Việt Nam: **NhacCuaTui** (có LRC) bổ sung cho Zing.
   - Nguồn **chỉ có lời thô** (Genius, Uta-Net, lời do người dùng dán) để kết hợp với mục 2 bên dưới.
2. **Tự timing từ lời thô (forced alignment)**: có lời nhưng không có timestamp → chạy **WhisperX / stable-ts** trên audio bản gốc (hoặc beat có bè) để sinh LRC theo từ. Kết hợp mục 4.1-D để chuyển sang beat. Cách này phá được giới hạn "phải có LRC sẵn".
3. **Đóng góp ngược lại**: LRCLIB có API publish. Thêm nút "Chia sẻ lyric đã căn lên LRCLIB" để cộng đồng có thêm dữ liệu cho những bài chưa có.
4. **Giữ phần đang bị bỏ** khi import TTML: bè phụ, song ca (duet), bản dịch. Đây cũng là dữ liệu cho motion ở mục 4.3.
5. Tự chọn kết quả tốt nhất (word-timed > line-timed, thời lượng khớp, tên khớp) khi điểm tin cậy cao. Vẫn cho đổi, nhưng không bắt chọn.

### 4.3 Motion lyric

**Hiện trạng**: 8 effect CSS chỉ tách theo chữ với delay cố định (75–95ms/chữ), **không bám word timing**. Classic karaoke có bám. JIZURA và Folia đẹp nhưng là bundle vendor đã build: muốn sửa phải build lại từ source zip và không tham số hóa được.

**Đề xuất: engine motion riêng "Manokara Motion"**
- **Bám timeline**: mỗi từ có `start/end` (Enhanced LRC hoặc nội suy). Effect là hàm `(progress của dòng, progress của từ, audioEnergy) → style`, chạy theo clock dùng chung, không dùng `setTimeout`/CSS delay.
- **Preset là JSON** (an toàn, không chứa code): 3 pha `enter / active / exit`, mỗi pha gồm keyframe cho `opacity, translate, scale, rotate, blur, color, letterSpacing, clipReveal` + easing + stagger theo từ/ký tự. Ví dụ: `{"enter":{"from":{"y":40,"opacity":0},"stagger":"word","ease":"backOut"}, "active":{"fill":"sweep","glow":0.6}, …}`.
- **Renderer**: DOM + Web Animations cho preset nhẹ; Canvas/WebGL (Pixi, đã có trong Folia) cho particle, glow, distortion.
- **Trình chỉnh preset** trong Overlay Studio: thanh trượt, xem trước bằng Sample data, lưu/xuất/nhập preset, áp dụng theo bài (đã có cơ chế lưu style theo bài).
- **Theo vai hát**: màu riêng cho song ca/bè (dữ liệu từ TTML), hiệu ứng riêng cho đoạn điệp khúc (đánh dấu section).
- Tiếp tục dùng **audio reaction** đã có (6 dải năng lượng) làm input cho preset.
- Vẫn giữ JIZURA/Folia như các "gói hiệu ứng ngoài". Effect mới làm trên engine riêng để chủ động được.

### 4.4 "Tìm là hát được": bỏ bước chuẩn bị

Mục tiêu: **gõ tên bài → Enter → đang hát** trong khoảng 3 giây.

1. **Ô tìm kiếm thống nhất** trả về *thẻ bài*, không phải video thô. Mỗi thẻ ghép sẵn beat tốt nhất, lyric tốt nhất và trạng thái khớp (huy hiệu từ 4.1-A, hoặc "đã được cộng đồng căn" từ 4.1-C).
2. Mỗi thẻ có 2 nút: **▶ Hát ngay** (phát luôn, tự đưa vào hàng chờ) và **＋ Thêm vào hàng chờ**. Song Editor chỉ mở khi người dùng bấm "Chỉnh".
3. **Prefetch**: khi rê chuột/di phím tới một kết quả, gọi trước tìm lyric để bấm là có ngay.
4. **Làm sạch tên video** (sửa luôn B1 và B2): bỏ các tiền tố/hậu tố `【カラオケ】`, `karaoke`, `beat`, `tone nam/nữ`, `off vocal`, `instrumental`, `lyrics`, `MV`…; tách `Tên bài / Ca sĩ` và `Ca sĩ - Tên bài`.
5. **Setlist thành "Hàng chờ"** kiểu máy karaoke: setlist cũ vẫn giữ để ai muốn chuẩn bị trước thì dùng, còn mặc định là hàng chờ động.
6. **Khán giả gửi bài (song request)**: đọc chat YouTube Live/Twitch (lệnh `!sr tên bài`) hoặc một trang request riêng có token → vào hàng chờ chờ duyệt. Overlay hiện danh sách request. Tính năng này rất được streamer hát ưa chuộng.
7. **Điều khiển từ điện thoại**: link remote (dùng lại cơ chế room/token có sẵn) để chọn bài, next, chỉnh offset trong lúc đứng hát.

### 4.5 Overlay

**Hiện trạng**: schema v1 cố định 3 block + 6 theme + 4 font. Server từ chối mọi key lạ (`object_value` so khớp tuyệt đối), nên không thể thêm phần tử mới nếu không đổi schema. Renderer playlist dựng DOM cứng theo theme.

**Đề xuất: Overlay v2 dạng "scene + layer"**

```jsonc
{
  "version": 2,
  "width": 1920, "height": 1080,
  "scenes": {
    "singing":  { "layers": [ /* … */ ] },
    "mc":       { "layers": [ /* … */ ] },   // tự chuyển khi status = mc
    "starting": { "layers": [ /* … */ ] },
    "ending":   { "layers": [ /* … */ ] }
  },
  "layers": [
    { "type": "lyrics",   "rect": {…}, "preset": "motion:sweep-glow" },
    { "type": "text",     "rect": {…}, "text": "Đang hát: {{now.title}} — {{now.artist}}", "style": {…} },
    { "type": "queue",    "rect": {…}, "mode": "upcoming", "limit": 6, "item": "{{index}}. {{title}}", "style": {…} },
    { "type": "progress", "rect": {…}, "style": {…} },
    { "type": "image",    "rect": {…}, "src": "asset:logo" },
    { "type": "cover",    "rect": {…} },                 // thumbnail YouTube
    { "type": "timer",    "rect": {…}, "source": "mc" }, // đếm MC / countdown
    { "type": "requests", "rect": {…} },                 // từ 4.4-6
    { "type": "shape",    "rect": {…}, "style": { "fill": "#000", "opacity": 0.4, "radius": 24, "blur": 16 } }
  ]
}
```

- **Style mỗi layer**: font (danh sách Google Fonts + font cài sẵn), cỡ, màu, gradient, viền chữ, đổ bóng, glass blur, bo góc, padding.
- **Animation khi đổi bài** cho từng layer (slide/fade/flip), dùng chung engine với 4.3.
- **Biến động** `{{now.title}}`, `{{next.title}}`, `{{elapsed}}`, `{{remaining}}`, `{{index}}/{{total}}`, `{{requester}}`…
- **Template**: 6 theme hiện tại chuyển thành template v2; xuất/nhập JSON để chia sẻ (sau này có thể làm thư viện template).
- **Một URL OBS** cho cả lyric + playlist (vẫn giữ 2 URL cũ cho tương thích).
- **Asset ảnh**: upload logo/khung (giới hạn dung lượng, chỉ ảnh, server lưu theo room).
- **Tương thích**: viết `migrateV1toV2()` ở cả client lẫn server; renderer v1 giữ nguyên cho layout cũ.
- Studio: thêm **panel Layers** (thứ tự, ẩn/khóa), thanh chèn phần tử, snap/guide, chọn nhiều layer và căn chỉnh theo nhóm.

---

## 5. Đề xuất sắp xếp lại UI

```
Header: [Tìm bài (thẻ bài)]  ……………  [Remote] [Ngôn ngữ] [?] [Theme]
Tabs:   Hát  |  Live (OBS)  |  Overlay Studio  |  Thư viện

Hát:      [Hàng chờ / Setlist] [Stage + điều khiển + Key] [Lyrics + Sync (Tap-sync)]
Live:     URL OBS, trạng thái relay, effect/font/màu lyric, audio reaction, remote, song request
Overlay:  Studio v2 (scenes/layers)
Thư viện: My songs, playlist, backup/restore, lịch sử hát
```

- Đưa cột "OBS output" sang tab **Live**: màn Hát còn 3 cột thoáng hơn.
- Gộp các điều khiển Key về một chỗ; panel Sync có nút **Tap** lớn và gợi ý phím tắt.
- Thẻ bài trong hàng chờ có huy hiệu: lyric ✅/⚠️, word-timed, đã căn, có Romaji.

---

## 6. Lộ trình đề xuất

| Giai đoạn | Nội dung | Ước lượng |
|---|---|---|
| **P0: Sửa nhanh** | B1–B5; làm sạch tên video + tách title/artist; tự điền và tự tìm lyric khi chọn video; tự chọn lyric khi điểm tin cậy cao; huy hiệu khớp thời lượng; **Export/Import thư viện** (B6) | 1–2 tuần |
| **P1: Hát ngay** | Thẻ bài + "Hát ngay" + prefetch; hàng chờ động; Tap-sync 1 và 2 điểm; tách tab Live | 2–4 tuần |
| **P2: Overlay v2** | Schema v2 + migrate; layer text/queue/progress/image/timer/shape; panel Layers; scene tự chuyển theo trạng thái; 6 template chuyển đổi | 4–6 tuần |
| **P3: Motion engine** | Engine bám timeline + preset JSON + trình chỉnh; song ca/bè từ TTML | 4–6 tuần |
| **P4: Đồng bộ thông minh** | Kho đồng bộ cộng đồng theo videoId; warp nhiều neo; provider Kugou/NhacCuaTui; publish LRCLIB | 4–6 tuần |
| **P5: Tự động hóa âm thanh** | Hàng đợi job; tự căn chroma DTW; forced alignment WhisperX cho lời thô; song request từ chat; remote điện thoại | 6–10 tuần |

**Thứ tự ưu tiên**: P0 → P1 giải quyết trực tiếp feedback "tìm là dùng luôn" với chi phí thấp. P2 xử lý phần Overlay bạn đang vướng. P4–P5 là phần tạo khác biệt lớn nhất (beat lệch, thiếu lyric) nhưng tốn hạ tầng nhất.

## 7. Nợ kỹ thuật nên xử lý dần

- `manokara-controller.js` (≈1.850 dòng) vẫn ôm cả song mutation, relay, search, OBS. Nên tách thành service (`song-service`, `search-service`, `relay-publisher`) trước khi làm P1.
- i18n đang dịch theo chuỗi tiếng Anh (`ManokaraI18n.text('…')`), nên sửa câu chữ là mất bản dịch. Nên chuyển sang key.
- Nhiều đoạn JSX là một dòng dài nối liền (đặc biệt `features/obs-output/View.jsx`), khó review. Nên format lại bằng Prettier.
- Thư mục `outputs/` vừa chứa source viết tay (`manokara-core.js`, `manokara-effects.js`…) vừa chứa build output và vendor. Nên tách `outputs/` (build) khỏi `public/` (source tĩnh).
- Dữ liệu chỉ nằm local. Nếu làm kho cộng đồng (4.1-C) thì tiện bổ sung **đồng bộ thư viện theo tài khoản** (tùy chọn).

## 8. Rủi ro cần cân nhắc

- **YouTube ToS**: tải/stream audio phía server (fallback, DTW, Demucs) đều vướng. Nên để sau cờ cấu hình, mặc định tắt ở bản public.
- **Bản quyền lời bài hát**: kho cộng đồng chỉ lưu timing/metadata, không lưu lời.
- **API không chính thức** (Zing, NetEase, QQ, Kugou) có thể đổi bất cứ lúc nào. Giữ kiến trúc adapter như hiện tại, báo lỗi theo từng nguồn.
- **Chi phí VPS**: DTW/WhisperX cần CPU/GPU và hàng đợi; nên cache kết quả theo `(videoId, lyricId)`.

## 9. Đã làm trên nhánh `feat/motion-effects` (06/12/2026)

**Nguồn đã nghiên cứu**

- [MOCHA Console – styles](https://mochaconsole.com/styles): lấy ý tưởng (KTV hai dòng, chữ dọc, flow, hạt, nhãn trạng thái, playlist dạng băng chuyền/vé/tanzaku). Phần mềm đóng, **không** dùng code hay asset.
- [vysmodev/vysmo](https://github.com/vysmodev/vysmo) – `@vysmo/text` (MIT): catalog preset vào/ra dòng, stagger, easing. Đã tích hợp, chạy headless theo đồng hồ chung.
- [amll-dev/applemusic-like-lyrics](https://github.com/amll-dev/applemusic-like-lyrics): AGPL-3.0 + phụ thuộc pixi → không gộp; layout Flow tự viết.
- [tsparticles](https://github.com/tsparticles/tsparticles): tham khảo kiểu hạt; tự viết lớp canvas nhẹ thay vì thêm thư viện lớn.

**Lyric – Manokara Motion**: 13 cảnh (Starlit KTV, Gold dust, Snow wave, Bubble wave, Rain sparkle, Vertical ballad, Flow, Fireflies, Embers, Sakura, Word pop, Kinetic, Neon), 11 loại hạt, 30 kiểu vào dòng, mật độ 0–300 %, lưu theo từng bài; tua/tạm dừng/Live sync không làm lệch.

**Playlist**: thêm 9 preset (Carousel, Poster, Tanzaku, Sticker, Ticket, Film, Nightglass, Pastel, Line), hiệu ứng đổi bài (fade/slide/flip/pop/blur), lớp hạt phủ khung, nhãn trạng thái EN/VI/JA, rail ngang tự canh bài đang hát.

**Kiểm thử**: 82 test Node (thêm `tests/test_motion.cjs`), 105 test backend (thêm test schema cho trường motion/playlist mới; sửa test route `/__lyrics/*` vốn đã lỗi từ trước). Chưa chạy `tests/browser_smoke.py` vì máy chưa cài Playwright/Chromium.

**Còn lại từ kế hoạch**: lỗi B1 (tiêu đề có 【…】 làm rỗng truy vấn lời), "tìm là hát" (4.4), đo lệch beat/lyric (4.1).
