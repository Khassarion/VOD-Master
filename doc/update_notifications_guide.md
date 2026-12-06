# 업데이트 알림 작성 가이드

새 버전을 배포할 때 `doc/update_notifications_data.js`에 어떻게 항목을 추가하는지 설명한다.
더 이상 `update_notification_vX.Y.Z.html` 같은 파일을 새로 만들지 않는다 — `doc/update_notification.html` 한 페이지가
`?v=` 쿼리로 버전을 받아서, 이 데이터 파일의 내용을 `update_notification_render.js`로 조립해 보여준다.

## 1. 기본 틀

`update_notifications_data.js`의 `window.UPDATE_NOTIFICATIONS` 객체에 버전 문자열을 키로 추가한다.
키는 `manifest.json`의 `version`과 정확히 같은 문자열이어야 한다 (예: `"1.8.2.1"`, `v` 없이).

```js
window.UPDATE_NOTIFICATIONS = {
    // ... 기존 버전들 ...

    "1.9.0.0": {
        date: `2026.12.20`,
        blocks: [
            // 아래 "2. blocks 작성법" 참고
        ],
        bugfixes: [
            // 선택. 없으면 이 필드 자체를 생략한다.
        ],
    },
};
```

맨 아래 "VOD Master에 어떤 기능들이 있는지... 알아보세요" 안내문은 `update_notification_render.js`가
**모든 버전에 항상 자동으로** 붙인다. 데이터 쪽에서는 신경 쓸 필요 없다.

`date`는 제목 아래 작게 보이는 배포일이다. README의 "업데이트 내역"에 적는 날짜와 같은 값을 쓰면 된다.
모르면 그냥 생략한다 — 필드가 없으면 날짜 줄 자체가 안 보인다.

## 2. blocks 작성법

`blocks`는 배열이고, 배열의 원소 하나가 화면에서 글머리 기호(•) 하나(= `<li>` 하나)가 된다.
모든 필드는 선택이며, 필요한 것만 조합해서 쓴다.

| 필드 | 용도 |
|---|---|
| `heading` | **굵게** 나오는 제목. 예: `"새 기능: 클립 탐색기"` |
| `tag` | 제목 옆에 작은 회색 글씨로 붙는 플랫폼 표시. 예: `"SOOP"`, `"크롬 확장"`. `heading`과 같이만 쓴다 |
| `text` | 제목이 있으면 그 옆에 이어서, 없으면 단독으로 나오는 본문. HTML을 써도 된다 |
| `items` | 본문 아래 작은 글머리 목록(▪). 문자열 배열, HTML 허용 |
| `media` | `items` **다음에** 보여줄 이미지/영상 HTML (대부분 이 경우) |
| `leadMedia` | `items`보다 **먼저** 보여줄 때만 쓴다 (드묾, 예: 영상으로 먼저 보여주고 설명이 뒤따르는 경우) |

### 가장 흔한 형태: 단순 버그 수정 한 줄

```js
"1.9.0.1": {
    blocks: [
        { text: `특정 상황에서 발생하던 오류를 수정했습니다.` },
    ],
},
```

### 제목 + 설명 목록이 있는 새 기능

```js
{
    heading: `새 기능: 어떤 기능`,
    tag: `SOOP`,
    items: [
        `무엇을 할 수 있는지 설명.`,
        `설정에서 ON/OFF할 수 있습니다. (기본 ON)`,
    ],
},
```

### 이미지 한 장을 같이 보여줄 때

`notif-img` 클래스(공용 스타일: 전체 폭, 둥근 모서리, 그림자, 위쪽 여백)를 쓰고,
클릭하면 확대되는 `preview-image` 클래스 + `onclick="openImageModal(this.src)"`를 같이 붙인다.

```js
{
    heading: `새 기능: 어떤 기능`,
    items: [`설명.`],
    media: `<img src="img/example.png" alt="어떤 기능 스크린샷" class="preview-image notif-img" onclick="openImageModal(this.src)">`,
},
```

이미지는 `doc/img/`에 넣고 `src="img/파일명.png"`처럼 상대경로로 참조한다 (기존 이미지들과 동일).

### 이미지 두 장을 나란히 보여줄 때

`preview-images-row` 래퍼로 감싸면 안의 `.preview-image`들이 알아서 반폭씩 나란히 배치된다. 이미지 자체엔
별도 style이 필요 없다.

```js
{
    heading: `새 기능: 어떤 기능`,
    items: [`설명.`],
    media: `<div class="preview-images-row">
        <img src="img/before.png" alt="적용 전" class="preview-image" onclick="openImageModal(this.src)">
        <img src="img/after.png" alt="적용 후" class="preview-image" onclick="openImageModal(this.src)">
    </div>`,
},
```

### 그 외 특이한 배치

이미지 3장 이상을 한 줄에 배치하거나, 비교용으로 배경색을 깔거나 하는 등 흔하지 않은 레이아웃은
그냥 `media`/`items` 안에 필요한 style을 직접 인라인으로 적으면 된다. 두 번 이상 반복해서 쓰게 되면
그때 `update_notification_common.css`에 클래스를 새로 만들어 빼는 걸 고려한다.

## 3. bugfixes (접고 펴는 별도 섹션)

메인 목록과는 별개로, "버그 수정 내역 보기"를 눌러야 펼쳐지는 섹션이다. 눈에 덜 띄어도 되는
잡다한 수정 사항을 여기 모아둔다. 없으면 필드 자체를 생략한다.

```js
bugfixes: [
    `사소한 버그 A를 수정했습니다.`,
    `사소한 버그 B를 수정했습니다.`,
],
```

## 4. 공지 내용이 없는 패치 버전 (alias)

핫픽스처럼 별도로 쓸 내용이 없어서 이전 버전과 같은 내용을 그대로 보여줘도 되는 경우,
`blocks`를 쓰는 대신 `alias`로 이전 버전을 가리키게 한다.

```js
"1.9.0.2": { alias: "1.9.0.1", date: `2026.12.22` },
```

사용자가 드롭다운에서 "1.9.0.2"를 선택해도 "1.9.0.1"에 적힌 내용이 그대로 보인다(제목도 포함).
alias는 체인으로 연결해도 되지만, 가능하면 실제 내용이 있는 버전을 바로 가리키는 게 깔끔하다.

`date`는 alias에도 따로 적는다. 내용은 가리키는 버전과 같아도, 실제로 배포된 날짜는 다르기 때문이다.

## 5. 다 쓰고 나서 확인할 것

1. `doc/update_notification.html`을 브라우저로 직접 열거나 `?v=1.9.0.0`을 붙여서 내용이 제대로
   뜨는지 확인한다. 이전/다음 버튼과 드롭다운에도 새 버전이 보여야 한다.
2. `node --check doc/update_notifications_data.js`로 문법 오류가 없는지 확인한다.
3. `manifest.json`의 `version`이 데이터 파일에 추가한 키와 정확히 같은지 확인한다 — 다르면
   업데이트 알림 모달이 "이 버전의 업데이트 알림 내용이 아직 없습니다"를 띄운다.

## 6. 문자열 작성 시 주의

- 모든 필드는 백틱(`` ` ``) 문자열로 쓴다. HTML 속성은 쌍따옴표(`"`)를 쓰므로 백틱이면 충돌 없이 그대로 적을 수 있다.
- 내용 안에 백틱이나 `${...}` 형태의 글자가 들어가면 JS 템플릿 리터럴 문법과 충돌하니 피한다(지금까지는 쓸 일이 없었다).
- `items`/`bugfixes` 배열의 마지막 원소 뒤에도 쉼표를 찍어 둔다(trailing comma) — 다음 항목을 추가할 때 diff가 깔끔하다.
