# Kiến thức đáng học trong EnglishPod

Tài liệu này tổng hợp các kỹ thuật, quyết định thiết kế và "bẫy" thực tế mà project đã gặp, để đọc lại khi cần học hoặc làm tính năng tương tự. Mỗi mục trỏ về file code gốc. Muốn hiểu sâu hơn thì đọc file đó, vì comment trong code thường giải thích *tại sao*.

Mục lục:

1. [Kiến trúc tổng thể: local-first](#1-kiến-trúc-tổng-thể-local-first)
2. [React: các pattern đáng chú ý](#2-react-các-pattern-đáng-chú-ý)
3. [Thuật toán lặp lại ngắt quãng (SRS)](#3-thuật-toán-lặp-lại-ngắt-quãng-srs)
4. [Sinh câu hỏi game: hàm thuần, RNG tiêm vào](#4-sinh-câu-hỏi-game-hàm-thuần-rng-tiêm-vào)
5. [Thao tác DOM trên HTML có sẵn](#5-thao-tác-dom-trên-html-có-sẵn)
6. [Audio: chuỗi nguồn dự phòng và chọn CDN](#6-audio-chuỗi-nguồn-dự-phòng-và-chọn-cdn)
7. [Web Speech API và các bẫy trên iOS](#7-web-speech-api-và-các-bẫy-trên-ios)
8. [Đồng bộ nhiều thiết bị](#8-đồng-bộ-nhiều-thiết-bị)
9. [Bảo mật backend: session, CSRF, Google sign-in](#9-bảo-mật-backend-session-csrf-google-sign-in)
10. [PostgreSQL và Prisma: upsert hàng loạt](#10-postgresql-và-prisma-upsert-hàng-loạt)
11. [Pipeline dữ liệu tĩnh](#11-pipeline-dữ-liệu-tĩnh)
12. [Kiểm chứng không cần test framework](#12-kiểm-chứng-không-cần-test-framework)
13. [Quy trình làm việc và hạ tầng](#13-quy-trình-làm-việc-và-hạ-tầng)
14. [Tóm tắt: các nguyên tắc rút ra](#14-tóm-tắt-các-nguyên-tắc-rút-ra)

---

## 1. Kiến trúc tổng thể: local-first

```
Trình duyệt                                      Server (tùy chọn)
┌───────────────────────────────┐               ┌──────────────────────────┐
│ UI (React)                    │               │ Express 5 + zod          │
│   │ đọc: useSrs()             │               │   /auth/google           │
│   │ ghi: action trong store   │               │   /sync ──► service.ts   │
│   ▼                           │  POST /api/   │              │           │
│ srsStore.ts ◄──► localStorage │ ◄──sync────► │   Prisma ──► PostgreSQL  │
│   │ subscribeLocalChanges     │  (cookie)     └──────────────────────────┘
│   ▼                           │
│ sync.ts (chạy nền)            │   Dữ liệu tĩnh: public/{transcripts,vocab,
└───────────────────────────────┘   dialogue,core}/*.json build sẵn từ scripts/
```

- **UI không bao giờ chờ mạng.** Mọi thao tác ghi vào localStorage ngay, sync chạy nền. Không đăng nhập thì app vẫn chạy đủ, chỉ không có sync (`apiEnabled` trong `src/lib/api.ts`).
- **Dữ liệu nặng là file tĩnh build sẵn**, không gọi API từ điển/dịch lúc runtime. Xem [mục 11](#11-pipeline-dữ-liệu-tĩnh).
- Spec gốc: `docs/superpowers/specs/2026-09-28-google-auth-sync-design.md` (phần "Nguyên tắc: local-first").

**Bài học:** với app cá nhân, local-first cho trải nghiệm nhanh, chạy được offline, và backend trở thành phần phụ có thể tắt.

---

## 2. React: các pattern đáng chú ý

### 2.1. External store với `useSyncExternalStore`

`src/lib/srsStore.ts` không dùng Redux/Zustand/Context. Đó là một biến module `state` cộng với một `Set` listener:

```ts
let state = load()
const listeners = new Set<() => void>()

function setState(updater, { remote = false } = {}) {
  const next = updater(state)
  if (next === state) return            // không đổi thì không render lại
  state = next
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  listeners.forEach((l) => l())
  if (!remote) localChangeListeners.forEach((l) => l())  // chỉ thay đổi local mới kích hoạt sync
}

export function useSrs() {
  return useSyncExternalStore(subscribe, () => state)
}
```

Điểm hay:
- **State bất biến** (immutable): mỗi action tạo object mới, nên so sánh `===` đủ để biết có đổi không.
- **Chỉ thay đổi qua action** được export (`rateCard`, `addDeck`…), nên invariant (gắn `updatedAt`, để lại tombstone) được giữ ở một chỗ.
- Cờ `remote` tách *thay đổi do sync áp vào* khỏi *thay đổi do người dùng*, tránh vòng lặp sync → ghi → sync.
- Store chạy được trong Node (verify script giả `localStorage`), vì nó không phụ thuộc React ngoài một hook.
- `sync.ts` dùng lại đúng pattern này cho `useSyncStatus()`.

### 2.2. Định tuyến bằng hash, không cần thư viện

`src/lib/hooks.ts`: `useHashRoute()` chỉ là `useSyncExternalStore` lắng nghe `hashchange`. `navigate(route)` gán `location.hash`. Mọi route `#vocab…` vẽ `VocabApp` thành **lớp phủ** lên trang podcast. Trang podcast vẫn mounted nên `<audio>` không mất vị trí đang nghe.

**Bài học:** muốn giữ state của một component (ví dụ player) khi "chuyển trang", đừng unmount nó, mà phủ trang khác lên trên.

### 2.3. React Compiler

`vite.config.ts` bật `babel-plugin-react-compiler`, nên compiler tự memo hóa và gần như không cần viết `useMemo`/`useCallback` tay.

### 2.4. Reset state ngay trong render thay vì trong effect

`src/components/AudioPlayer.tsx`:

```ts
if (renderedEpisodeId !== episode.id) {
  setRenderedEpisodeId(episode.id)
  setSourceIndex(0)
  ...
}
```

Đây là pattern "adjusting state when a prop changes" trong tài liệu React. Nếu reset trong `useEffect`, `<audio>` sẽ có một lần render trỏ vào URL dự phòng của bài cũ và tốn một request thừa. Ref thì không được ghi trong render, nên `resumeRef` vẫn reset trong effect, và effect này **khai báo trước** effect load để chạy trước trong cùng commit.

### 2.5. Một effect thay vì hai effect + `setTimeout`

`src/components/Transcript.tsx`: chèn HTML transcript rồi trang trí DOM nằm trong **cùng một effect**. Comment ghi lại rằng bản cũ tách làm hai và phải `sleep 150ms` chờ `innerHTML`, tức là có race condition. Một effect thì thứ tự được bảo đảm.

Effect thứ hai chỉ tô màu từ theo giai đoạn thẻ (`data-stage`). Nhờ tách ra, chấm một thẻ chỉ đổi màu chứ không chèn lại cả transcript.

### 2.6. Event delegation cho HTML không do React render

Transcript là HTML chèn bằng `innerHTML`, nên không gắn được `onClick` cho từng phần tử. Thay vào đó có **một** handler `onContentClick` trên container, đọc `e.target.closest(...)` và `data-*` để biết người dùng bấm vào đâu.

### 2.7. SWR với "file thiếu là trạng thái bình thường"

```ts
const vocabFetcher = (url) => fetch(url).then((res) => (res.ok ? res.json() : null))
```

File từ vựng/bản dịch có thể chưa có (chưa dịch xong). Fetcher trả `null` thay vì ném lỗi, và UI hiển thị bản không trang trí. Key SWR là `null` khi transcript đang ẩn, nên chưa mở thì chưa tải.

---

## 3. Thuật toán lặp lại ngắt quãng (SRS)

File: `src/lib/srs.ts`. Đây là biến thể SM-2 với learning steps kiểu Anki, viết **thuần** (card vào → card mới ra, không I/O).

### Máy trạng thái của thẻ

```
new ──► learning (bước 1 phút, 10 phút) ──Good ở bước cuối──► review (đơn vị: ngày)
                                                                │  ▲
                                                          Again │  │ hết bước relearning
                                                                ▼  │
                                                            relearning (10 phút)
```

| Thông số | Giá trị | Ý nghĩa |
| --- | --- | --- |
| `START_EASE` | 2.5 | hệ số nhân interval ban đầu |
| `MIN_EASE` | 1.3 | ease không xuống dưới mức này |
| Again | ease −0.2, interval ×0.5, `lapses++` | quên |
| Hard | interval ×1.2, ease −0.15 | |
| Good | interval × ease | |
| Easy | interval × ease × 1.3, ease +0.15 | |
| `MAX_INTERVAL` | 730 ngày | trần |
| `MATURE_INTERVAL` | 21 ngày | thẻ "nở hoa" (bloom) |
| `LEECH_LAPSES` | 4 | quên ≥ 4 lần là "leech", luôn hiện câu ví dụ |

### Các chi tiết tinh tế

- **Ôn sớm hơn lịch:** nếu nhân interval đầy đủ thì là thưởng như thể đã nhớ qua cả khoảng thời gian. Code tính interval mới từ **thời gian thực đã trôi qua**, và không bao giờ cho interval co lại.
- **Thẻ review đến hạn vào đầu ngày** (`startOfDay(now) + days * DAY`): học buổi tối thì hôm đến hạn không phải chờ tới tối.
- **Hard ở bước đầu** chờ nửa đường giữa bước 1 và bước 2, theo quy tắc của Anki.
- `previewDelay()` chạy thử `schedule()` để hiện "10 phút / 4 ngày" trên nút. Hàm thuần nên tái dùng được ngay.
- `rating satisfies never` trong `default:` bắt lỗi lúc compile nếu thêm rating mới mà quên xử lý (exhaustiveness check).
- **Một thẻ cho mỗi từ** (`cardId` = chữ thường, gom khoảng trắng): cùng một từ xuất hiện ở nhiều bài chỉ học một lần, `episodeIds` ghi các bài chứa nó.
- **Giới hạn từ mới mỗi ngày** (`newPerDay`, mặc định 15) nằm trong `newCardsLeft()`/`buildQueue()` ở `srsStore.ts`.

**Bài học:** tách thuật toán thuần khỏi lưu trữ thì kiểm chứng dễ, tái dùng dễ (preview nút), và đọc hiểu độc lập.

---

## 4. Sinh câu hỏi game: hàm thuần, RNG tiêm vào

File: `src/lib/quiz.ts`, kiểm bởi `scripts/verify_quiz.js` trên **mọi** file vocab.

- **Độ khó theo giai đoạn thẻ** ("nhận diện trước, nhớ lại sau"):

  | Giai đoạn | Kiểu câu hỏi |
  | --- | --- |
  | seed (mới) | chọn nghĩa, nghe chọn từ |
  | sprout (đang học) | + đánh vần |
  | bud (đang ôn) | nghe, đánh vần, cloze |
  | bloom (≥ 21 ngày) | cloze, chép chính tả |

- **Lùi giai đoạn khi thiếu dữ liệu:** `allowedKinds()` lọc kiểu hỏi theo khả năng (có TTS không, có câu ví dụ không). Nếu giai đoạn hiện tại không còn kiểu nào thì lùi về giai đoạn trước.
- **Không quá 2 câu cùng kiểu liên tiếp** (`MAX_RUN`).
- **RNG truyền vào làm tham số** (`rng: () => number = Math.random`): verify script dùng RNG có seed để kết quả lặp lại được.
- **Fisher–Yates shuffle** đúng chuẩn, không dùng `sort(() => Math.random() - 0.5)` (cách đó lệch phân phối).
- **So khớp đáp án gõ tay** với `comparable()`: `normalize('NFC')`, chữ thường, bỏ dấu câu bằng Unicode property escape `/[^\p{L}\p{N}\s]/gu`, **giữ dấu tiếng Việt**. Nghĩa có nhiều sense ("chộp lấy, vơ lấy") được tách theo `,`/`;`.

---

## 5. Thao tác DOM trên HTML có sẵn

File: `src/lib/highlightVocab.ts`. Bài toán: tô từ vựng trong một dòng thoại, nhưng transcript gốc có lỗi dính từ ("wantyou") và dấu nháy cong (`’`), còn câu ví dụ thì sạch.

Kỹ thuật:

1. **"Squash" kèm bảng vị trí:** bỏ khoảng trắng, gập nháy cong thành nháy thẳng, đồng thời lưu `at[i]` là vị trí gốc của mỗi ký tự giữ lại. So khớp trên chuỗi đã squash, rồi map ngược ra offset trong văn bản gốc.
2. **DOM `Range` + `TreeWalker`** (`rangeOf`): một đoạn [start, end) có thể trải qua nhiều text node. TreeWalker duyệt các text node, cộng dồn độ dài để đặt `setStart`/`setEnd`.
3. **Bọc từ cuối lên đầu** (`.reverse()`): bọc một đoạn phía sau không làm lệch offset của đoạn phía trước.
4. **Idempotent:** trước khi bọc, gỡ các `<mark>` cũ (`replaceWith(...childNodes)`) và gọi `normalize()` để gộp text node.
5. **Bỏ overlap:** sắp theo start, lấy đoạn sớm hơn (dài hơn khi hòa).
6. **Thứ tự các lượt trang trí quan trọng:** highlight chạy *trước* khi chèn nút dịch, để `textContent` của dòng chỉ là chữ.

`scripts/verify_examples.js` kiểm dữ liệu bằng **cùng quy tắc so khớp**, nên dữ liệu đã qua verify thì chắc chắn highlight được.

---

## 6. Audio: chuỗi nguồn dự phòng và chọn CDN

Files: `src/lib/audioSources.ts`, `src/components/AudioPlayer.tsx`, spec `2026-07-31-audio-source-migration-design.md`.

### Chẩn đoán bằng đo đạc

Người dùng báo audio "đôi lúc không load". Spec ghi lại phép đo: `archive.org` (apex) timeout, nhưng data node `ia8xxx.us.archive.org` vẫn trả 200. Kết luận là bị chặn ở tầng ISP/DNS/SNI chứ không phải server sập, mà link `/download/` lại bắt buộc đi qua apex để lấy redirect 302.

### Thứ tự nguồn và lý do

1. **jsDelivr ghim theo commit SHA**: trả `Cache-Control: immutable, max-age=31536000`, nên nghe lại thì không tốn request nào.
2. **raw.githubusercontent**: đo được nhanh gấp đôi nhưng chỉ cache 300s và có throttle chống lạm dụng.
3. **archive.org gốc**: phương án cuối.

**Bài học:** ghim CDN theo SHA (không theo branch) thì nội dung bất biến và cache được vĩnh viễn. Đổi SHA thì phải cập nhật `REF`.

### Chi tiết trong player

- `onError` → chuyển sang nguồn kế tiếp. Hết nguồn thì **tắt spinner** và hiện lỗi; trước đây spinner quay mãi.
- **Đọc vị trí từ React state, không từ element:** lúc `error` bắn ra thì `audio.currentTime` đã bị reset về 0.
- `reloadNonce`: một số tăng dần để ép effect chạy lại kể cả khi `sourceIndex` đã là 0 (nút "Thử lại").
- `{ once: true }` cho listener `loadedmetadata`, và cleanup gỡ listener.
- Mở vườn từ vựng (`suspended`) thì player tạm dừng, đóng lại thì phát tiếp nếu trước đó đang phát.

---

## 7. Web Speech API và các bẫy trên iOS

File: `src/lib/speech.ts` (comment đầu file liệt kê đủ 4 bẫy), `src/lib/voices.ts`.

| Bẫy trên iOS/WebKit | Cách xử lý |
| --- | --- |
| `speak()` bị bỏ qua nếu chưa có thao tác người dùng | `unlockOnFirstGesture()`: lần chạm/phím đầu tiên nói một câu rỗng `volume = 0` |
| `cancel()` rồi `speak()` cùng tick làm mất câu mới | chỉ cancel khi đang nói, rồi `setTimeout(60ms)` mới speak |
| Máy đặt tiếng Việt thì `lang='en-US'` có thể không chọn giọng Anh | chọn `voice` tường minh |
| Giọng en-US đầu danh sách (Aaron, Albert) nghe như robot | `voices.ts` **xếp hạng** giọng: danh sách giọng tự nhiên, phạt giọng novelty, ưu tiên Enhanced/Premium |
| Gạt nút im lặng thì TTS câm nhưng `<audio>` vẫn kêu | TTS thuộc audio session "ambient", media thuộc "playback". Đặt `navigator.audioSession.type = 'playback'` (Safari 17+), và với Safari cũ thì **loop một file WAV im lặng** tạo bằng `DataView` |
| Utterance không còn ai tham chiếu bị GC giữa chừng | giữ trong biến module `current` |
| Engine bị pause sau khi tab ẩn | `if (synth.paused) synth.resume()` |

Kỹ thuật nhỏ đáng học: tạo file WAV 44 byte header + PCM 8-bit trong bộ nhớ, rồi `URL.createObjectURL(new Blob(...))`.

---

## 8. Đồng bộ nhiều thiết bị

Đây là phần nhiều kiến thức nhất. Files: `src/lib/sync.ts`, `src/lib/srsStore.ts` (`collectSrsChanges`, `applySyncResult`), `server/src/sync/service.ts`.

### 8.1. Mô hình dữ liệu cho sync

- Mọi bản ghi có **`updatedAt`** (epoch ms do thiết bị gán).
- **Xóa không xóa thật mà để lại tombstone** (`deletedAt`). Nếu xóa thật, một thiết bị khác còn giữ bản cũ sẽ "hồi sinh" nó ở lần sync sau.
- Server giữ tombstone **kể cả cho thẻ server chưa từng có**, cùng lý do trên.
- `migrate()` khi load: dữ liệu cũ chưa có `updatedAt` được gán từ `lastReview ?? addedAt`. Settings người dùng đã chỉnh trước khi có sync được gán `now`, nếu không chúng sẽ thua giá trị mặc định chưa chỉnh của thiết bị khác.

### 8.2. Chiến lược merge

| Dữ liệu | Cách merge | Lý do |
| --- | --- | --- |
| Thẻ, deck, settings | **Last-write-wins** theo `updatedAt` | đơn giản, đủ dùng cho dữ liệu cá nhân |
| Tiến độ bài học (4 bước) | **max từng trường** (`GREATEST`) | các bước chỉ có thể "đã xong", nên max giao hoán và kết hợp, thứ tự push không quan trọng (giống CRDT) |
| Review log | append-only, khóa bằng **UUID do thiết bị tạo**, `ON CONFLICT DO NOTHING` | push lại khi retry không bị nhân đôi (idempotent) |
| Thống kê ngày trước khi có log | gửi một lần kèm `importId` (UUID) | import lại không cộng dồn |

### 8.3. Cursor và `rev`

- Mỗi lần ghi trên server lấy `rev = nextval('sync_rev')` từ một **sequence** PostgreSQL.
- Thiết bị giữ `cursor` là rev lớn nhất đã thấy. Lần sync sau server trả các hàng có `rev > cursor`.
- Phía client gửi các thứ đã đổi kể từ `lastPushAt` (thời điểm *bắt đầu* push thành công lần trước).

### 8.4. Các ca biên mà code đã xử lý

- **Hai sync chồng nhau của cùng user** có thể commit rev lệch thứ tự, và một lần pull xen giữa sẽ bỏ sót mãi mãi rev nhỏ hơn. Cách xử lý là `pg_advisory_xact_lock(hashtext(userId))` để mỗi user chỉ có một sync tại một thời điểm.
- **Lệch đồng hồ giữa các thiết bị:** một push thua (vì bản kia mới hơn) không tạo rev mới. Nếu thiết bị đã pull bản thắng từ trước, cursor sẽ không bao giờ gửi lại nó và thiết bị giữ mãi bản thua. Vì vậy server **luôn trả lại mọi hàng thiết bị vừa push**, theo trạng thái hiện tại trên server.
- **Lesson chỉ tăng `rev` khi một bước thực sự đổi** (`IS DISTINCT FROM`), nên push cũ không đánh thức thiết bị khác.
- **"Đặt lại tiến độ"** (`resetAt`): server tombstone mọi thứ có `updated_at < resetAt`, và bỏ qua mọi push cũ hơn mốc reset.
- **Đổi tài khoản trên cùng máy:** `ownerId` trong meta. Nếu dữ liệu local thuộc tài khoản khác thì xóa, không bao giờ trộn. Nếu là dữ liệu tạo lúc chưa đăng nhập thì gộp vào tài khoản.
- **Tương thích client/server cũ:** server cũ không gửi `newPerDay`/`lessons` thì client coi là optional. Client cũ không gửi `newPerDay` thì server có nhánh SQL riêng, không ghi đè.
- Xóa tombstone local **chỉ khi giá trị đã gửi khớp** (`cardTombstones[id] === deletedAt`). Nếu người dùng xóa lại trong lúc đang push thì tombstone mới vẫn còn.

### 8.5. Lịch chạy sync (`sync.ts`)

- Sync ngay khi khởi động, **2 giây sau** một thay đổi local (debounce), khi tab hiện lại (`visibilitychange`), khi có mạng lại (`online`).
- `scheduleSync(delay)` chỉ đặt lại timer nếu lần mới **sớm hơn** lần đã hẹn.
- **Single-flight:** `inFlight ??= runSync().finally(() => inFlight = null)`. Gọi nhiều lần thì cùng chờ một promise.
- **Backoff** 5s → 30s → 120s, chỉ retry với lỗi mạng (status 0), 429, 5xx. Lỗi 401 thì đăng xuất mềm và giữ dữ liệu.
- Đăng xuất: sync lần cuối, và nếu thất bại thì hỏi xác nhận trước khi xóa dữ liệu local.

---

## 9. Bảo mật backend: session, CSRF, Google sign-in

Files trong `server/src/`.

- **Cùng origin, không CORS:** dev thì Vite proxy `/api` → `:3001`, prod thì `vercel.json` rewrite `/api/*` → Render. Cookie là first-party, JS không phải cầm token.
- **Session cookie** (`auth/sessions.ts`):
  - Token `randomBytes(32)` dạng base64url. **DB chỉ lưu SHA-256 của token**, nên lộ DB cũng không lộ token dùng được.
  - `HttpOnly`, `SameSite=Lax`, `Secure` chỉ khi `req.secure` (dev chạy http qua proxy).
  - **Sliding expiry** 30 ngày, nhưng chỉ ghi DB tối đa một lần mỗi ngày, để không tốn một lần ghi cho mỗi request.
  - Session hết hạn được dọn khi user đăng nhập (không cần cron).
- **Chống CSRF** (`sameOrigin.ts`): cookie tự đi kèm mọi request, nên một trang khác có thể khiến trình duyệt POST tới đây. Hai lớp chặn:
  1. POST phải có header `Origin` nằm trong danh sách cho phép.
  2. Bắt buộc `Content-Type: application/json`, vì form HTML không gửi được kiểu này, còn `fetch` cross-site gửi JSON thì cần preflight mà server không bao giờ chấp nhận.
- **Google ID token** (`auth/google.ts`): **bắt buộc truyền `audience`**, vì thiếu nó thì `verifyIdToken` chấp nhận token cấp cho *bất kỳ* app nào. Kiểm thêm `email_verified`. Lý do từ chối chi tiết chỉ ghi log server, client chỉ nhận mã lỗi chung.
- **Rate limit** (`rateLimit.ts`): sau rewrite của Vercel nhiều user có thể chung IP, nên route đã đăng nhập dùng **userId làm key**. `app.set('trust proxy', ...)` để đọc IP thật.
- **Lỗi một định dạng duy nhất** (`errors.ts`): `{ error: { code, message } }`. `ZodError` → 400, body quá lớn → 413, JSON hỏng → 400, còn lại → 500 và không lộ stack. Express 5 tự bắt lỗi từ async handler.
- **Validate đầu vào bằng zod** (`sync/schema.ts`) với giới hạn độ dài/kích thước, kèm `.default()` cho dữ liệu cũ thiếu trường.
- `/health` vừa để kiểm tra sống, vừa để frontend "đánh thức" instance free-tier đang ngủ.

---

## 10. PostgreSQL và Prisma: upsert hàng loạt

`server/src/sync/service.ts` dùng `$executeRaw` thay vì vòng lặp Prisma. Lần sync đầu có thể gửi khoảng 4.000 thẻ (~1,5 MB), và mỗi bảng chỉ tốn **một câu lệnh**:

```sql
INSERT INTO cards AS c (...)
SELECT ... FROM jsonb_to_recordset($1::jsonb) AS x("id" text, "updatedAt" bigint, ...)
ON CONFLICT (user_id, card_id) DO UPDATE SET ...
WHERE c.updated_at < EXCLUDED.updated_at      -- last-write-wins ngay trong SQL
```

Kỹ thuật đáng nhớ:
- `jsonb_to_recordset`: truyền cả mảng JSON thành một tham số, rồi Postgres biến nó thành bảng tạm.
- `ON CONFLICT ... DO UPDATE ... WHERE`: upsert có điều kiện.
- `GREATEST(a, b)` tự bỏ qua NULL, hợp với merge "max từng trường".
- `IS DISTINCT FROM`: so sánh an toàn với NULL.
- `COUNT(*) FILTER (WHERE ...)`: đếm có điều kiện trong một lần quét.
- Template literal của Prisma (`$executeRaw\`...${x}\``) **tự tham số hóa**, không bị SQL injection.
- `latestBy()` khử trùng lặp trong cùng batch trước khi insert (Postgres báo lỗi nếu một `ON CONFLICT` chạm cùng một hàng hai lần).
- Thời gian thiết bị lưu dạng **`BigInt` epoch ms** (cùng đơn vị với `Date.now()`), còn thời gian server dùng `DateTime`.
- Index `@@index([userId, rev])` phục vụ đúng truy vấn pull.
- Prisma 7 sinh client vào `server/src/generated/prisma` (generator `prisma-client`).

---

## 11. Pipeline dữ liệu tĩnh

Thư mục `scripts/`. Nguyên tắc: **nguồn soạn tay** (`scripts/data/*.jsonl`) → **builder** → **file sinh ra** (`public/...`). Không sửa file sinh ra bằng tay.

- **Build-time thay vì gọi API lúc runtime:** spec `vocab-ipa-vietnamese` ghi lại rằng tính năng gọi API từ điển lúc runtime từng tồn tại rồi bị gỡ. `build_vocab.js` ghi lại phép đo: `api.dictionaryapi.dev` trả Cloudflare 1015/429 ở khoảng 45 request song song. Giải pháp là dùng **CMUdict offline** (phủ 96%) và tự chuyển ARPABET → IPA, kèm tách âm tiết theo các onset hợp lệ. Chỉ khoảng vài trăm từ còn thiếu mới hỏi Wiktionary.
- **Khóa bản dịch theo (từ, định nghĩa)** chứ không theo từ: 429 từ có nhiều nghĩa khác nhau ("complimentary" vừa là "miễn phí" vừa là "khen ngợi").
- **Hoặc đủ, hoặc không ghi:** file vocab của một bài chỉ được ghi khi mọi mục đã dịch, nên file tồn tại thì chắc chắn đầy đủ. Mục thiếu được in ra chứ không ghi thành chuỗi rỗng.
- **Script trích xuất chạy lại an toàn** (`extract_*.js`, `rank_core.js`): giữ nguyên các trường đã soạn tay, chỉ cập nhật trường tính toán.
- **Xếp hạng 1000 từ cốt lõi** (`rank_core.js`): điểm = hạng NGSL/N + hạng tần suất trong 365 hội thoại/N. Câu ví dụ ưu tiên câu thoại đã có bản dịch (bản dịch có sẵn), rồi câu dài 5–15 từ.
- **App và script dùng chung một quy tắc:** script `import` trực tiếp `src/lib/*.ts` (Node 22.18+ tự bỏ type), nên chuẩn hóa/so khớp của dữ liệu và của UI không thể lệch nhau. Vì vậy import giữa các module `src/lib` phải ghi đuôi `.ts`.
- **Deck 1000 từ dùng dải ID riêng 10001–10010** trong không gian deck sẵn có, nên không phải đổi server, DB hay sync (`src/lib/coreDecks.ts`).

---

## 12. Kiểm chứng không cần test framework

Project **cố ý** không dùng Vitest/Jest. Thay vào đó:

- Mỗi `scripts/verify_*.js` là một script Node độc lập: in danh sách vấn đề và `exit` khác 0 nếu có lỗi.
- Kiểm trên **dữ liệu thật** (mọi file vocab, mọi transcript) chứ không chỉ trên vài ví dụ giả, nên bắt được lỗi dữ liệu lẫn lỗi code.
- Giả môi trường tối thiểu: `globalThis.localStorage = { getItem: () => null, setItem: () => {} }` rồi `await import('../src/lib/srsStore.ts')`.
- `server/scripts/smoke.ts` chạy end-to-end với DB thật.
- `pnpm session -- email` in một dòng `__devSignIn(...)` để đăng nhập ở dev mà không cần Google.
- Phần còn lại kiểm bằng cách chạy app thật trong trình duyệt.

```bash
for f in scripts/verify_*.js; do node "$f" || break; done
```

**Bài học:** logic thuần (`srs.ts`, `quiz.ts`, `highlightVocab.findHits`) cộng với script kiểm trên dữ liệu thật là một cách nhẹ nhưng hiệu quả, miễn là code được thiết kế để chạy được ngoài trình duyệt.

---

## 13. Quy trình làm việc và hạ tầng

- **Spec → plan → code:** mỗi tính năng lớn có spec trong `docs/superpowers/specs/` (bảng "Quyết định đã chốt", lý do, phạm vi) và plan trong `docs/superpowers/plans/`. Tính năng lớn được chia đợt (A: từ trong ngữ cảnh → B: vòng học → C: timestamp → D: sprint).
- **Comment giải thích *tại sao***, kèm số liệu đo và lịch sử ("bản cũ phải sleep 150ms", "spinner quay mãi"). Đây là tài liệu sống tốt nhất của project.
- **Triển khai:** frontend trên Vercel (kèm workflow GitHub Pages), API trên Render, `vercel.json` rewrite `/api`. Vite `base: './'` để chạy được dưới subpath của Pages.
- **Bẫy môi trường:** Vite 7 cần Node 22 (Node 20.9 lỗi `crypto.hash is not a function`), và verify script cần Node 22.18+ để import `.ts`. Lưu ý workflow `deploy.yml` hiện vẫn dùng `node-version: 20`.
- Prettier: không chấm phẩy, nháy đơn, trailing comma, rộng 100.

---

## 14. Tóm tắt: các nguyên tắc rút ra9 

1. **Local-first:** UI đọc/ghi local, mạng chỉ là đồng bộ nền.
2. **Logic thuần tách khỏi I/O** (`srs.ts`, `quiz.ts`), nên dễ kiểm, dễ tái dùng, chạy được trong Node.
3. **Mọi thao tác ghi đều gắn `updatedAt`, mọi thao tác xóa đều để tombstone.** Đây là điều kiện để sync đúng.
4. **Chọn chiến lược merge theo bản chất dữ liệu:** LWW cho bản ghi, max cho cột chỉ tăng, append-only kèm UUID cho log.
5. **Idempotency** cho mọi thứ có thể bị retry (UUID log, `importId`, `ON CONFLICT DO NOTHING`).
6. **Đo trước khi sửa:** chẩn đoán archive.org bằng bảng đo, chọn CMUdict vì đo được rate limit, chọn jsDelivr vì header cache.
7. **Thiết kế cho thất bại:** chuỗi nguồn audio dự phòng, file dữ liệu thiếu là trạng thái bình thường, backoff có chọn lọc.
8. **Dữ liệu tĩnh build sẵn thay vì gọi API runtime**, và chỉ ghi file khi đủ dữ liệu.
9. **Bảo mật mặc định:** cookie HttpOnly, hash token, kiểm Origin + JSON để chống CSRF, bắt buộc audience cho token Google.
10. **Một nguồn sự thật cho quy tắc:** script dữ liệu import chính code của app.
11. **Ghi lại *tại sao*** trong comment và spec, kể cả những gì đã thử và bỏ.
