---
name: video-prompt-flow
description: >-
  Systematic framework combining 120 camera movement/lens/FX keywords (Google Flow, Kling, Wan, Veo, Sora) and 88 cinema lighting/color/film-look codes under a 6-Layer Architecture for writing realistic, stable film-grade video generation prompts (Image-to-Video and Text-to-Video). Use whenever the user asks to write, refine, generate, or optimize video prompts, or mentions video prompts, prompt tạo video, google flow, veo, kling, wan, sora, hiệu ứng camera, tạo video chân thực, or mã lệnh tạo video.
---

# Video Prompt Flow: Hướng Dẫn Soạn Prompt Video Điện Ảnh (120 Hiệu Ứng Camera + 88 Mã Lệnh)

Kỹ năng này tích hợp **120 từ khóa hiệu ứng camera trực tiếp** (chuẩn Google Flow / Kling / Wan) cùng **hệ thống 88 mã lệnh ánh sáng – màu phim – độ nét** và **công thức 6 lớp điện ảnh**, giúp video AI chuyển động ổn định, đúng ý đồ đạo diễn và loại bỏ cảm giác "nhựa giả".

## Tài Liệu Tham Chiếu
* **120 hiệu ứng camera (11 nhóm A–K + 5 combo + quy tắc 4 bước):** [120-camera-effects.md](./references/120-camera-effects.md)
* **88 mã lệnh điện ảnh (ánh sáng, chân dung, màu phim, FX):** [88-flow-codes.md](./references/88-flow-codes.md)

---

## 1. Quy Tắc Vàng Khi Viết Prompt Video

1. **Giới hạn 1–2 chuyển động camera / shot:** Theo quy chuẩn 120 hiệu ứng Google Flow / Kling / Wan, mỗi lần chỉ kết hợp **tối đa 1–2 chuyển động máy quay** để khung hình ổn định, không méo vật thể hay xung đột quỹ đạo.
2. **Không dán cú pháp `/mã` vào prompt thực tế:** Google Flow, Kling, Wan, Veo, Sora chỉ hiểu **từ khóa / thuật ngữ tiếng Anh trực tiếp** (ví dụ `orbit 360`, `slow push in`, `golden hour light`, `35mm cinematic film stock look`). Chỉ dùng `/mã` để ghi chú giải thích cho người dùng khi cần.
3. **Tăng chất điện ảnh có kiểm soát:** Kết hợp tốc độ (`slow`, `fast`, `smooth`), ánh sáng (`golden hour`, `neon`, `softbox`...) và chất liệu phim/độ nét từ bảng 88 mã.

---

## 2. Hai Chế Độ Soạn Prompt

### Chế độ A — Prompt Nhanh / Image-to-Video (Google Flow, Kling, Wan)
Dùng khi người dùng đã có ảnh đầu vào (Image to Video) hoặc cần prompt gọn nhẹ, ưu tiên chuyển động camera chính xác:
```
[Mô tả ngắn chủ thể & hành động] + [1–2 từ khóa camera từ 120 hiệu ứng] + [Tốc độ (slow/fast/smooth) & Ánh sáng]
```
* **Ví dụ:** `a woman leaning on a blue boat, orbit 360, golden hour light`

### Chế độ B — Master Prompt 6 Lớp (Text-to-Video / Cảnh Điện Ảnh Đầy Đủ)
Dùng khi dựng cảnh mới hoàn toàn hoặc yêu cầu chất lượng điện ảnh cao:
```
[1. Subject & Action] + [2. Environment & Details] + [3. Camera Angle & Framing] + [4. Camera Motion (≤2)] + [5. Lighting & Atmosphere] + [6. Color Science, Film Look & Optics]
```
1. **Subject & Action:** Chủ thể trung tâm đang làm gì, biểu cảm, hành động (`sprint`, `stroll`, `turn toward camera`...).
2. **Environment & Details:** Không gian, thời tiết, chất liệu bối cảnh.
3. **Camera Angle & Framing:** Góc đặt máy & cỡ khung (Nhóm J trong 120 hiệu ứng: `low angle`, `worm's eye view`, `over the shoulder`, `close up`, `wide shot`, `symmetrical shot`, `establishing shot`... hoặc Nhóm 1–2 trong 88 mã).
4. **Camera Motion (tối đa 1–2 chuyển động):** Chọn từ Nhóm A–E, H, I, K của 120 hiệu ứng (`slow push in`, `orbit 360`, `drone reveal`, `tracking shot`, `steadicam`, `whip pan`, `crane up`...).
5. **Lighting & Atmosphere:** Nguồn sáng & tâm trạng (`golden hour`, `blue hour`, `chiaroscuro`, `rim light`, `volumetric light rays`, `neon lighting`, `softbox`... từ Nhóm 6 của 88 mã).
6. **Color Science, Film Look & Optics:** Tiêu điểm, độ sâu, màu phim (Nhóm F–G của 120 hiệu ứng như `shallow depth of field`, `anamorphic lens`, `bokeh background`, `rack focus`, kết hợp Nhóm 7–10 của 88 mã như `radiant natural skin texture`, `35mm cinematic film stock`, `orange and teal color grading`...).

---

## 3. Tóm Tắt 11 Nhóm Camera (120 Hiệu Ứng) & 5 Combo Chuẩn

Tra bảng chi tiết 01–120 tại [120-camera-effects.md](./references/120-camera-effects.md):
* **A. Xoay & bay quanh (01–12):** `orbit 360`, `orbit left/right`, `half orbit`, `slow/fast orbit`, `arc shot`, `orbit and rise/descend`, `spiral up/down`, `360 turntable`.
* **B. Drone & góc cao (13–24):** `drone fly`, `drone fly over/through`, `drone reveal`, `drone pull back/push in`, `aerial view`, `top down shot/rotate`, `FPV drone`, `FPV dive`, `flyover landscape`.
* **C. Tiến – lùi – trượt (25–38):** `dolly in/out`, `push in`, `pull out`, `slow/fast push in`, `dolly zoom`, `reverse dolly zoom`, `truck left/right`, `tracking shot`, `follow shot`, `lead shot`, `parallax slide`.
* **D. Lia – ngước – nghiêng (39–50):** `pan left/right`, `slow pan`, `whip pan`, `tilt up/down`, `tilt up reveal`, `dutch angle`, `camera roll`, `barrel roll`, `pan and tilt`, `swing shot`.
* **E. Nâng – hạ – cẩu (51–58):** `pedestal up/down`, `crane up/down`, `jib shot`, `boom shot`, `rise and reveal`, `ground to sky`.
* **F. Zoom & ống kính (59–72):** `zoom in/out`, `crash zoom`, `snap zoom`, `slow zoom`, `earth zoom out/in`, `macro zoom`, `eye zoom`, `fisheye lens`, `wide angle`, `telephoto compression`, `anamorphic lens`, `tilt shift`.
* **G. Lấy nét & độ sâu (73–80):** `focus pull`, `rack focus`, `shallow depth of field`, `deep focus`, `bokeh background`, `focus reveal`, `split diopter`, `soft focus`.
* **H. Thời gian & tốc độ (81–90):** `time lapse`, `day to night time lapse`, `hyperlapse`, `slow motion`, `super slow motion`, `speed ramp`, `freeze frame`, `bullet time`, `reverse motion`, `motion blur`.
* **I. Cầm tay & tự nhiên (91–98):** `handheld`, `shaky cam`, `steadicam`, `gimbal shot`, `POV shot`, `walking POV`, `car mount shot`, `camera shake impact`.
* **J. Góc máy & bố cục (99–110):** `epic shot`, `establishing shot`, `low/high angle`, `worm's eye view`, `over the shoulder`, `extreme close up`, `close up`, `medium shot`, `wide shot`, `symmetrical shot`, `silhouette shot`.
* **K. Hiệu ứng đặc biệt (111–120):** `through the window`, `through the keyhole`, `portal transition`, `match cut transition`, `infinite zoom`, `vertigo effect`, `levitation float`, `underwater move`, `lens flare sweep`, `light leak`.

### 5 Combo Gợi Ý An Toàn (≤ 2 Chuyển Động)
1. **Cảm xúc:** `slow push in + shallow depth of field`
2. **Mở đầu hoành tráng:** `drone reveal + golden hour`
3. **Giới thiệu sản phẩm / nhân vật:** `orbit 360 + slow motion`
4. **Thành phố / công trình:** `time lapse + crane up`
5. **Hành động tốc độ:** `FPV dive + motion blur`

### Nhóm Ánh Sáng, Chân Dung & Màu Phim Bổ Trợ (88 Mã Lệnh)
Tra thuật ngữ chi tiết tại [88-flow-codes.md](./references/88-flow-codes.md):
* **Ánh sáng:** `/sunsetglow`, `/duskhour`, `/neonpulse`, `/darkmood`, `/softbox`, `/edgelight`, `/shadowform`, `/spotbeam`, `/lightrays`, `/glowbehind`, `/nightcity`.
* **Nâng chất chân dung & chi tiết:** `/glowskin`, `/crispsubject`, `/softbackdrop`, `/blurback`, `/dropdetail`, `/precisefocus`.
* **Màu phim & FX:** `/filmlook`, `/amberlook`, `/icylook`, `/orangeteal`, `/mutedtone`, `/highcontrast`, `/brightbalance`, `/sunflare`, `/rainbowsplit`, `/digitalglitch`.

---

## 4. Cách Trình Bày Cho Người Dùng

Khi người dùng yêu cầu viết hoặc tối ưu prompt video:
1. **Ý đồ đạo diễn & Chế độ:** Xác định thể loại, cảm xúc và chế độ phù hợp (Image-to-Video ngắn gọn hay Text-to-Video 6 lớp).
2. **Lựa chọn hiệu ứng (≤ 2 chuyển động camera):** Nêu rõ 1–2 từ khóa camera (nhóm A–K) + ánh sáng/màu phim/nâng chất đi kèm.
3. **Prompt tiếng Anh hoàn chỉnh (Copy-paste trực tiếp):** Xuất prompt **một dòng, sạch, không chứa `/mã`** để dán thẳng vào Google Flow / Kling / Wan / Veo / Sora. Nếu người dùng làm Image-to-Video, cung cấp thêm bản rút gọn đặt từ khóa camera ở cuối câu.
4. **Biến thể gợi ý (1–2 phương án):** Đề xuất combo thay thế (ví dụ đổi nhịp `slow` sang `fast` hoặc đổi sang `orbit 360 + slow motion`, `slow push in + shallow depth of field`).

---

## 5. Ví Dụ Mẫu

### Ví dụ 1: Image-to-Video nhanh (Giới thiệu nhân vật / sản phẩm)
* **Hiệu ứng chọn:** `orbit 360` + `slow motion` (Combo 03) + ánh sáng giờ vàng.
* **Prompt dán Google Flow / Kling / Wan:**
  > `a woman leaning on a blue boat, gentle breeze moving her hair, orbit 360, slow motion, golden hour light, shallow depth of field`

### Ví dụ 2: Text-to-Video 6 lớp (Cảnh hành động tốc độ)
* **Hiệu ứng chọn:** `FPV dive` + `motion blur` (Combo 05), `low angle`, kết hợp ánh sáng đêm & màu cam-xanh (`/nightcity`, `/neonpulse`, `/orangeteal`, `/filmlook`).
* **Prompt dán Google Flow / Veo / Sora:**
  > `An undercover agent sprinting across rain-slicked city streets at night, neon reflections glistening on wet asphalt, low angle tracking into an intense FPV dive with directional motion blur, pulsing magenta and cyan neon city ambience, dramatic orange and teal color grading, 35mm cinematic film stock look, realistic.`

### Ví dụ 3: Cảnh cảm xúc chân dung (Chế độ 6 lớp)
* **Hiệu ứng chọn:** `slow push in` + `shallow depth of field` (Combo 01) + `close up`, kết hợp `/glowskin`, `/crispsubject`, `/softbox`, `/filmlook`.
* **Prompt dán Google Flow / Kling / Wan:**
  > `A young woman looking silently out a rain-streaked cafe window with subtle emotion, warm minimalist cafe interior in soft background, close up framing, slow push in, soft diffused warm lighting, shallow depth of field with creamy bokeh background, radiant natural skin texture, pin-sharp facial clarity, 35mm cinematic film stock look.`
