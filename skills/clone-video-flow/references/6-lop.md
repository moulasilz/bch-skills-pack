# Quy trình 6 lớp điện ảnh — clone video Trung → Việt trên Google Flow

> Bản nâng cao của `co-ban.md` (cùng thư mục) (quy trình cơ bản, giữ nguyên).
> Phần kỹ thuật dùng chung — lệnh ffmpeg, đoạn JS copy ảnh ChatGPT → Flow, cài đặt, bảng lỗi — **xem trong quy trình cơ bản**; tài liệu này chỉ thay đổi cách **phân tích cảnh** và **viết prompt** theo `88-ma-lenh.md` (cùng thư mục).

---

## 1. Mục tiêu và điểm khác so với quy trình cơ bản

**Mục tiêu:** clone video giống bản gốc (nhân vật, bối cảnh, nhịp, thoại Việt), đồng thời nâng chất lượng hình ảnh theo ngôn ngữ điện ảnh của công thức 6 lớp: da thật, nét rõ, chất phim, ánh sáng có chủ đích — bớt cảm giác "nhựa AI".

| | Quy trình cơ bản | Quy trình 6 lớp |
|---|---|---|
| Phân tích cảnh | Thời gian, thoại, hành động | Thêm: mỗi cảnh được bóc thành **6 lớp** + **mã lệnh** tương ứng |
| Prompt | Mô tả tự do, các ý lồng nhau | Viết **đúng thứ tự 6 lớp**, dùng **thuật ngữ tiếng Anh** của từng mã |
| Màu sắc (Lựa chọn C) | Câu mô tả màu | Gắn với **mã ánh sáng & màu phim** cụ thể |
| Bảng cảnh gửi người dùng | Cảnh – thoại – credit | Thêm cột **Mã lệnh áp dụng** |

---

## 2. Nguyên tắc kết hợp khi clone

**Quy tắc vàng:** Flow **không hiểu** mã `/lệnh`. Mã chỉ dùng để **ghi chú, chọn và trao đổi** với người dùng. Trong prompt gửi Flow chỉ dán **thuật ngữ tiếng Anh tương đương** (cột "Thuật ngữ Prompt tiếng Anh" trong `88-ma-lenh.md`).

**Khóa và mở các lớp** — clone phải bám gốc, nên không phải lớp nào cũng được tự sáng tạo:

| Lớp | Khi clone | Nguồn |
|---|---|---|
| 1. Subject & Action | **Khóa hành động** theo gốc; thoại thay bằng tiếng Việt; tên nhân vật Việt | Bảng kịch bản gốc |
| 2. Environment & Details | **Khóa** theo gốc (B1) hoặc Việt hóa (B2) | Lựa chọn B + ảnh khung |
| 3. Camera Angle & Framing | **Khóa** theo gốc — chỉ đặt tên đúng cho góc máy gốc | Khung hình gốc |
| 4. Camera Motion | **Khóa** theo gốc — không thêm chuyển động bản gốc không có | Video gốc |
| 5. Lighting & Mood | **Mở** theo Lựa chọn C | Lựa chọn C |
| 6. Color, Film Look & Optics | **Mở có giới hạn**: luôn được thêm nhóm "nâng chất"; màu theo Lựa chọn C | Lựa chọn C + nhóm nâng chất |

**Nhóm "nâng chất" luôn được dùng** (không làm đổi nội dung): `/glowskin`, `/crispsubject`, `/filmlook`; thêm `/softbackdrop` cho cảnh cận/trung.

**Không dùng khi clone** (trừ khi bản gốc có hoặc người dùng yêu cầu): `/circleshot`, `/matrixtime`, `/timestretch`, `/speedshift`, `/hypershot`, `/burstzoom`, `/spinblur`, `/dropshot`, `/digitalglitch`, `/rainbowsplit`, `/neonwash`, `/grayscale`, `/purebw`, `/oldfilm` — vì làm lệch nhịp hoặc sai không khí phim ngắn đời thường.

**Giới hạn độ dài:** prompt Flow có thêm thoại và mốc thời gian, nên mỗi lớp chỉ 1 cụm ngắn (5–15 từ). Mỗi cảnh chọn **3–6 mã**, không nhồi.

---

## 3. Ba lựa chọn hỏi người dùng trước khi làm

Hỏi chung một lượt (`ask_question`), giống quy trình cơ bản:

- **A. Model** — lấy danh sách thật trong Flow, **hỏi trước khi tạo cảnh đầu tiên**; khuyên Omni 1.2 Flash; một model cho cả video.
- **B. Bối cảnh** — B1 giữ nguyên / B2 Việt hóa (đồng phục, trang phục, nhà, phố, đồ vật).
- **C. Màu sắc** — gắn với mã như bảng dưới:

| Lựa chọn | Mã lớp 5 (ánh sáng) | Mã lớp 6 (màu) | Thuật ngữ đưa vào prompt |
|---|---|---|---|
| **C1. Giữ gốc** | theo ánh sáng gốc (vd `/softbox` trong nhà, ánh sáng ban ngày ngoài trời) | `/filmlook` | `match the exact lighting and color grading of the first image, 35mm cinematic film stock look, organic grain` |
| **C2. Tươi sáng hơn** | `/sunsetglow` (ngoài trời) hoặc `/softbox` (trong nhà), có thể thêm `/glowbehind` | `/brightbalance`, `/amberlook` | `warm golden hour lighting with soft shadows, clean high-key exposure, warm amber glow, gently saturated colors` |
| **C3. U tối hơn** | `/darkmood`, có thể thêm `/edgelight` | `/icylook`, `/mutedtone`, `/highcontrast` | `moody chiaroscuro lighting with deep shadows, cold desaturated blue tone, muted colors, rich inky blacks` |
| **C4. Theo từng cảnh** | chọn C1/C2/C3 cho từng cảnh theo cảm xúc | | ghi vào bảng cảnh |

Lớp 5 & 6 vẫn phải **đổi ngay trong ảnh khung** (Bước 5 quy trình cơ bản) — Omni bám màu ảnh tham chiếu.

---

## 4. Các bước thực hiện

### Bước 1 — Phân tích video gốc
Như quy trình cơ bản (ffprobe, lưới khung 2 fps, dải phụ đề 4 fps, dò điểm cắt). Thêm: ở mỗi shot, ghi nhận **góc máy, cỡ khung, chuyển động máy, nguồn sáng** để bóc lớp 3–5.

### Bước 2 — Lập bảng cảnh 6 lớp
Mỗi phân cảnh (4–9s) một khối như sau:

```
CẢNH N – <tên cảnh> (mm:ss–mm:ss, Xs) – Màu: C1/C2/C3
Mã lệnh: /secondview /tightframe /pushin /softbox /glowskin /filmlook
1. Subject & Action : <ai, làm gì, cảm xúc> + thoại Việt theo mốc giây
2. Environment      : <bối cảnh gốc hoặc Việt hóa, đồ vật chính>
3. Angle & Framing  : <góc máy gốc → mã + thuật ngữ>
4. Camera Motion    : <chuyển động gốc → mã + thuật ngữ, "static" nếu đứng yên>
5. Lighting & Mood  : <theo C>
6. Color & Optics   : <theo C> + nâng chất
```
Gửi bảng cảnh **6 lớp + lời thoại Việt đầy đủ + ước tính credit** cho người dùng duyệt **trước** khi tách ảnh / sang ChatGPT / tạo video (mã lệnh giúp người dùng dễ sửa: "cảnh 3 đổi /pushin thành /hheld"). **Chưa duyệt bảng kịch bản thì chưa làm ảnh hay tạo video.**

### Bảng tra nhanh: hình ảnh trong video gốc → mã → thuật ngữ
| Thấy trong bản gốc | Mã | Thuật ngữ tiếng Anh dùng trong prompt |
|---|---|---|
| Hai người nói chuyện, máy sau vai một người | `/secondview` | `over-the-shoulder two-shot dialogue framing` |
| Mặt nhân vật chiếm gần hết khung | `/tightframe` | `tight close-up capturing subtle facial expressions` |
| Thấy từ ngực trở lên | `/closecrop` | `close-up shot, tight framing on the subject` |
| Thấy cả người + bối cảnh | `/fullscene` hoặc `/headtotoe` | `wide shot showing the full scene` / `full-length body shot` |
| Cảnh mở đầu giới thiệu nơi chốn | `/openingshot` | `establishing shot setting the environment` |
| Quay từ trên cao xuống đường/sân trường | `/birdseye` / `/skyview` | `high overhead bird's-eye view` / `aerial shot` |
| Nhìn qua cửa, khung cửa sổ | `/innerframe` | `framed through a doorway / window` |
| Nhân vật lệch một bên khung | `/thirdgrid` | `rule-of-thirds composition` |
| Cận vật (điện thoại, sách) | `/extremeclose` + `/precisefocus` | `extreme close-up insert shot, razor-sharp focus on the object` |
| Nét chuyển từ người này sang người kia | `/focusswap` | `rack focus shifting from foreground to background` |
| Máy tiến chậm vào mặt | `/pushin` | `slow push-in toward the subject` |
| Máy lùi ra | `/pullback` | `slow pull-back revealing the surroundings` |
| Máy đi theo người đang đi | `/followshot` + `/strollmode` | `tracking shot following the subject, casual natural walking pace` |
| Máy rung nhẹ cầm tay | `/hheld` | `subtle handheld camera motion` |
| Máy trôi mượt | `/glidecam` | `smooth steadicam glide` |
| Máy đứng yên | — | `static locked-off camera` |
| Nhân vật xuất hiện/bước vào gây chú ý (vd mẹ bắt gặp) | `/firstlook` / `/unveil` | `dramatic entrance reveal` |
| Cái nhìn cuối cảnh | `/lastlook` | `lingering final look, emotional closing glance` |
| Ánh đèn bàn học, đèn trong nhà dịu | `/softbox` | `soft diffused warm indoor lighting` |
| Ngược sáng cửa sổ | `/glowbehind` / `/edgelight` | `soft backlight from the window, gentle rim light on hair` |
| Đường phố ban đêm | `/nightcity` | `nocturnal city ambience, streetlamp reflections` |

### Bước 3–7 — Ảnh khung, mockup, làm sạch, chuyển sang Flow, tạo nhân vật
Như quy trình cơ bản. Bổ sung:
- Prompt làm sạch ảnh (ChatGPT) thêm lớp 5–6 theo Lựa chọn C, vd C2: `Also regrade: warm soft lighting, clean high-key exposure, gentle amber warmth, keep natural skin tones.`
- Mô tả nhân vật thêm `radiant natural skin texture, realistic pores` (`/glowskin`) để nhân vật không bị bệt da.

### Bước 8 — Viết prompt 6 lớp và tạo video
0. **Hỏi chọn model trước cảnh đầu tiên** (bắt buộc, như quy trình cơ bản).
1. Kiểm tra cài đặt: Video · Thành phần · 9:16 · model đã chọn · 720p · độ dài · x1 · credit.
2. Thêm thành phần: khung mở đầu → tham chiếu → nhân vật.
3. Dán prompt **một dòng**, theo khung:

**Mẫu – 1 shot (thứ tự 6 lớp, rồi thoại & âm thanh):**
> Use the first image as the exact opening frame. [1] <Tên> (character reference) <hành động>, <cảm xúc>. [2] <bối cảnh>, <đồ vật chính>, exactly as in the first image. [3] <thuật ngữ góc máy + khung>, same angle and framing as the first image. [4] <thuật ngữ chuyển động hoặc "static locked-off camera">. [5] <thuật ngữ ánh sáng theo C>. [6] <thuật ngữ màu theo C>, radiant natural skin texture, pin-sharp facial clarity, subtly defocused background, 35mm cinematic film stock look, realistic, vertical 9:16. Dialogue: 0-2s: <hành động>. 2-4s: <Tên> says in Vietnamese: "<thoại>" 4-6s: … Audio: only the characters' natural Vietnamese voices with accurate lip-sync, soft ambience. No narrator, no background music. No text, no subtitles, no captions on screen.

(Bỏ các nhãn [1]…[6] khi dán — chỉ để soát đủ lớp.)

**Mẫu – nhiều shot (HARD CUT):** mỗi shot có lớp 1, 3, 4 riêng; lớp 2, 5, 6 viết **một lần ở đầu** cho cả cảnh để đồng nhất.
> Short drama scene in 3 shots with hard cuts. Setting for all shots: <lớp 2>. Lighting for all shots: <lớp 5>. Look for all shots: <lớp 6 + nâng chất>, vertical 9:16. Use the first image as the opening frame and the second image for shot 3. Characters = references, identical in every shot. SHOT 1 (0-2.5s): <lớp 3>, <lớp 4>; <lớp 1 + thoại>. HARD CUT. SHOT 2 (2.5-4.5s): … HARD CUT. SHOT 3 (4.5-9s): … Audio: … No text, no subtitles, no captions on screen.

4. Bấm gửi **một lần**, chờ xong mới làm cảnh tiếp.

### Bước 9 — Hoàn thiện
Như quy trình cơ bản (người dùng nghe thử, làm lại cảnh lỗi, đổi tên "Cảnh N - …", tải 1080p từng video). Bảng cảnh gửi người dùng có thêm cột **Mã lệnh** và **Màu (C)**.

---

## 5. Ví dụ hoàn chỉnh (cảnh hội thoại trong nhà, màu C2)

```
CẢNH 2 – Vy xin mẹ đi xem phim (6s) – Màu: C2
Mã lệnh: /secondview /closecrop /pushin /softbox /amberlook /glowskin /filmlook
1. Vy quay sang mẹ, cười nũng nịu xin đi xem phim; mẹ hỏi lại nhẹ nhàng
2. Phòng học trong nhà, bàn học gỗ, đèn bàn (như khung gốc)
3. Over-the-shoulder two-shot, chest-up framing (giữ như gốc)
4. Slow subtle push-in (bản gốc có tiến nhẹ)
5. Soft diffused warm indoor lighting
6. Warm amber glow, clean high-key exposure + nâng chất
```
Prompt (một dòng):
> Use the first image as the exact opening frame. Vy, the teenage girl (character reference), turns from her desk toward her mother with a sweet pleading smile, the mother (character reference) stands beside her listening gently. A cozy study room with a wooden desk and desk lamp, exactly as in the first image. Over-the-shoulder two-shot dialogue framing, chest-up, same angle and framing as the first image. Slow subtle push-in toward the two characters. Soft diffused warm indoor lighting with gentle shadows. Warm amber glow, clean high-key exposure, radiant natural skin texture, pin-sharp facial clarity, subtly defocused background, 35mm cinematic film stock look, realistic, vertical 9:16. Dialogue: 0-1.5s: Vy turns to her mother. 1.5-4s: Vy says in Vietnamese: "Mẹ ơi, tối nay con đi xem phim với Linh được không ạ?" 4-6s: the mother asks gently in Vietnamese: "Đi với ai nữa hả con?" Audio: only the characters' natural Vietnamese voices with accurate lip-sync, soft quiet room ambience. No narrator, no background music. No text, no subtitles, no captions on screen.

(Lời thoại trong ví dụ chỉ để minh họa cách viết; khi làm thật lấy từ bảng kịch bản đã dịch.)

---

## 6. Lỗi riêng của quy trình 6 lớp

| Lỗi | Nguyên nhân | Cách sửa |
|---|---|---|
| Video không giống khung gốc, góc máy bị đổi | Lớp 3–4 viết sáng tạo, lệch gốc | Luôn thêm "same angle and framing as the first image"; chỉ dùng mã đúng với góc gốc |
| Nhân vật/bố cục "lạ" khi thêm nhiều mã | Prompt quá dài, nhồi > 6 mã | Mỗi cảnh 3–6 mã, mỗi lớp 1 cụm ngắn |
| Dán cả `/pushin…` vào Flow | Nhầm cách dùng | Chỉ dán thuật ngữ tiếng Anh; mã để trong bảng cảnh |
| Màu prompt khác màu ảnh, video lẫn lộn | Chỉ đổi màu trong prompt video | Đổi màu luôn trong ảnh khung (Bước 5) |
| Các shot trong cảnh khác màu nhau | Lớp 5–6 viết riêng từng shot | Viết lớp 2, 5, 6 một lần cho cả cảnh |
| Da bị "nhựa", mặt mờ | Thiếu nhóm nâng chất | Luôn thêm `/glowskin` + `/crispsubject` + `/filmlook` |

Các lỗi kỹ thuật khác (xuống dòng gửi nhiều lần, clipboard, upscale 1080p, bộ lọc vị thành niên…) — xem quy trình cơ bản.

---

## 7. Checklist

**Chuẩn bị & lựa chọn**
- [ ] Quyền dùng video gốc; Playwright MCP (trên trình duyệt Chromium đang mở), Flow, ChatGPT sẵn sàng
- [ ] Lựa chọn **B** (bối cảnh) và **C** (màu → mã ánh sáng & màu)
- [ ] Lựa chọn **A** (model) — hỏi trước khi tạo cảnh đầu tiên

**Phân tích & Duyệt kịch bản**
- [ ] Kịch bản gốc + bản dịch Việt, tên nhân vật Việt
- [ ] Mỗi shot ghi góc máy, cỡ khung, chuyển động, nguồn sáng
- [ ] Bảng cảnh **6 lớp + mã lệnh + thoại Việt** (3–6 mã/cảnh, lớp 2–4 khóa theo gốc) → **người dùng duyệt xong mới sang bước làm ảnh**

**Ảnh & nhân vật**
- [ ] Làm sạch khung (+ Việt hóa nếu B2, + đổi màu nếu C2/C3/C4)
- [ ] Chuyển sang Flow, đặt tên K1…Kn
- [ ] Tạo nhân vật, mô tả có `radiant natural skin texture`

**Video (từng cảnh)**
- [ ] Cài đặt đúng, model đã chọn
- [ ] Prompt một dòng, đủ 6 lớp theo thứ tự, **không có mã `/`**, có "same angle and framing as the first image", có nhóm nâng chất
- [ ] Gửi một lần, chờ xong mới làm cảnh tiếp

**Hoàn thiện**
- [ ] Người dùng nghe thử, làm lại cảnh lỗi
- [ ] Đổi tên, tải 1080p từng video
- [ ] Gửi bảng cảnh có cột Mã lệnh + Màu (C)
