// 버전별 업데이트 알림 "내용" 데이터. 실제 HTML 조립은 update_notification_render.js의
// renderNotificationEntry가 담당한다 (이 파일에는 완성된 HTML을 적지 않는다).
// 맨 아래 안내문("VOD Master에 어떤 기능들이 있는지...")은 모든 버전에 공통이라 렌더러가 항상 붙이고,
// 여기서는 신경 쓰지 않는다.
//
// 각 버전의 값은 다음 중 하나:
//   { alias: "X.Y.Z", date? }       — 별도 공지 없이 이전 버전 내용을 그대로 보여주는 패치 버전
//   { blocks, bugfixes?, date? }    — 실제 공지 내용
//
// date: 업데이트 알림 제목 아래 작게 보이는 날짜("YYYY.MM.DD"). 모르면 생략해도 되고(날짜 줄이 그냥 안 보임),
//       alias라도 그 버전이 실제로 나온 날짜를 따로 적는다 (내용은 같아도 배포일은 다를 수 있어서).
//
// blocks: changes-list의 <li> 하나하나. 전부 선택 필드이며 필요한 것만 조합해서 쓴다.
//   heading     <strong>로 감싸는 제목 (예: "새 기능: 클립 탐색기")
//   tag         제목 옆에 회색으로 붙는 플랫폼 표시 (예: "SOOP"). heading과 같이만 쓴다.
//   text        제목이 있으면 그 옆에 이어서, 없으면 단독으로 나오는 본문 텍스트(HTML 허용)
//   items       본문 아래 작은 글머리 목록 (문자열 배열, HTML 허용)
//   leadMedia   items보다 먼저 보여줄 이미지/영상 HTML (드물게 씀, 기본은 items 다음)
//   media       items 다음에 보여줄 이미지/영상 HTML
// bugfixes:   메인 목록 아래 "버그 수정 내역 보기"로 접고 펴는 별도 섹션의 글머리 목록
//
// 이미지/영상에 자주 쓰는 레이아웃은 update_notification_common.css의 클래스로 빼 두었다:
//   notif-img              전체 폭 이미지 한 장 (max-width:100%, 둥근 모서리, 그림자, 위 여백)
//   preview-images-row     이미지 여러 장을 한 줄에 나란히 (내부 .preview-image에 flex/반폭 스타일이 걸려 있음)
// 그 외 한 번만 쓰는 특이한 배치(비교 썸네일, 가운데 정렬 등)는 그대로 인라인 style로 둔다.
window.UPDATE_NOTIFICATIONS = {
    "1.2.3": {
        date: `2025.10.09`,
        blocks: [
            {
                text: `간단한 반복 재생 설정 기능을 추가했습니다. VOD 플레이어의 설정을 누르면 반복 재생 메뉴가 추가됩니다.`,
                media: `<div style="text-align: center; margin-top: 10px;">
                    <img src="https://raw.githubusercontent.com/Khassarion/VOD-Master/main/doc/img/loop_playing.png" alt="반복 재생 기능" class="preview-image notif-img" onclick="openImageModal(this.src)">
                </div>`,
            },
            { text: `이제 업데이트 시 1회에 한하여 업데이트 내역을 표시합니다. (설정에서 알림을 끌 수 있습니다.)` },
        ],
    },

    "1.2.4": {
        date: `2025.10.14`,
        blocks: [
            { text: `간혹 스크립트 로드 순서가 꼬여 기능이 동작하지 않던 문제를 수정했습니다.` },
        ],
    },

    // README에는 따로 날짜가 기록되어 있지 않다 (1.2.4와 1.3.0 사이 어느 날).
    "1.2.5": {
        blocks: [
            { text: `SOOP의 타임스탬프를 방송시간 외의 시간으로 설정할 수 있던 문제를 수정했습니다.` },
        ],
    },

    "1.3.0": {
        date: `2025.10.27`,
        blocks: [
            { text: `SOOP --> CHZZK 동기화 기능이 추가되어 이제 플랫폼 간 양방향 동기화가 가능합니다.` },
            {
                text: `전역 동기화 버튼이 추가되었습니다. 해당 VOD를 기준으로 나머지 열려있는 VOD들을 동기화합니다.`,
                media: `<img src="https://raw.githubusercontent.com/Khassarion/VOD-Master/main/doc/img/broadcastSync.png" alt="전역 동기화 버튼" class="preview-image notif-img" onclick="openImageModal(this.src)">`,
            },
            { text: `[SOOP과 동기화] 패널과 [CHZZK과 동기화] 패널이 [타 플랫폼과 동기화] 패널로 통합되었습니다.` },
            { text: `그 외 기능 개선 및 버그 수정 사항은 <a href="https://github.com/Khassarion/VOD-Master/blob/main/README.md#%EC%97%85%EB%8D%B0%EC%9D%B4%ED%8A%B8-%EB%82%B4%EC%97%AD" target="_blank">README</a>를 참고하세요.` },
        ],
    },

    "1.3.1": {
        date: `2025.11.02`,
        blocks: [
            {
                text: `이제 Sync VOD 버튼을 누르고 동기화 가능한 다시보기가 발견되면 자동으로 검색영역이 닫힙니다.`,
                // 비교용 흐린 배경 썸네일 2장: 다른 데서 재사용하지 않는 특이 배치라 그대로 인라인으로 둔다.
                media: `<div style="display: flex; align-items: center; gap: 10px; margin-top: 10px;">
                    <img src="https://raw.githubusercontent.com/Khassarion/VOD-Master/main/doc/img/chzzk_search_result_area_close_btn.png" alt="CHZZK 검색 닫기 버튼" class="preview-image" onclick="openImageModal(this.src)" style="width: calc(50% - 5px); height: auto; border-radius: 4px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); background: #f9f9f9; object-fit: contain;">
                    <img src="https://raw.githubusercontent.com/Khassarion/VOD-Master/main/doc/img/soop_search_result_area_close_btn.png" alt="SOOP 검색 닫기 버튼" class="preview-image" onclick="openImageModal(this.src)" style="width: calc(50% - 5px); height: auto; border-radius: 4px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); background: #f9f9f9; object-fit: contain;">
                </div>
                <span style="font-size: 14px; color: #666;">즉, 동기화 완료 후 위 이미지에 표시된 버튼을 누를 필요가 없습니다.</span>`,
            },
        ],
        bugfixes: [
            `CHZZK에서 pip상태가 된 다시보기를 닫았을 때 여전히 동기화를 시도할 수 있었던 문제를 수정했습니다.`,
            `VOD가 없는 상태에서 동기화를 시도할 수 있었던 문제를 수정했습니다.`,
            `VOD 페이지를 벗어낫음에도 전역동기화 버튼이 남아있던 문제를 수정했습니다.`,
        ],
    },

    "1.3.2": {
        date: `2025.12.02`,
        blocks: [
            { text: `편의성 개선: 검색창에 동기화 대상 스트리머를 입력하고 <span class="keyboard-shortcut"><kbd>Ctrl</kbd><span class="key-separator">+</span><kbd>Shift</kbd><span class="key-separator">+</span><kbd>Enter</kbd></span>를 누르면 첫 번째 SyncVOD 버튼을 자동으로 클릭합니다.` },
            { text: `타임스탬프 부분에 커서를 올리면 도움말 툴팁을 띄워줍니다.` },
        ],
        bugfixes: [
            `이제 타임스탬프 수정 시 방향키를 눌러도 VOD의 앞/뒤로 가기 기능이 동작하지 않습니다.`,
            `타임스탬프 텍스트를 복사할 때 텍스트 데이터만 복사됩니다. (배경, 글자 색상 제외)`,
            `CHZZK VOD 플레이어 페이지를 로딩할 때 저장된 설정값이 제대로 적용되지 않는 문제를 해결했습니다.`,
        ],
    },

    "1.4.0": {
        date: `2026.01.28`,
        blocks: [
            {
                heading: `[SOOP 새 기능]`,
                text: `이전 채팅 내역 복원 기능이 추가되었습니다.`,
                items: [
                    `VOD를 재생한 시점의 이전 채팅 내역을 불러올 수 있습니다.`,
                    `복원 구간을 설정할 수 있습니다. (기본 30초)`,
                    `복원 버튼에 커서를 올리면 다음 복원 구간이 표시됩니다.`,
                ],
                // 이미지 3장이라 preview-images-row(반폭 2장용)와는 안 맞아서 그대로 인라인으로 둔다.
                media: `<div style="display: flex; gap: 10px; margin: 10px 0; flex-wrap: nowrap;">
                    <img src="https://raw.githubusercontent.com/Khassarion/VOD-Master/main/doc/img/prevChatViewer.png" alt="이전 채팅 복원 기능" class="preview-image" onclick="openImageModal(this.src)" style="flex: 1; min-width: 0; height: auto; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                    <img src="https://raw.githubusercontent.com/Khassarion/VOD-Master/main/doc/img/prevChatViewer-restored.png" alt="이전 채팅 복원 후" class="preview-image" onclick="openImageModal(this.src)" style="flex: 1; min-width: 0; height: auto; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                    <img src="https://raw.githubusercontent.com/Khassarion/VOD-Master/main/doc/img/prevChatViewer-setting.png" alt="이전 채팅 복원 설정" class="preview-image" onclick="openImageModal(this.src)" style="flex: 1; min-width: 0; height: auto; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                </div>`,
            },
            {
                text: `타임스탬프와 전역 동기화 버튼의 위치가 우 하단 고정에서 vod 플레이어 재생 바 중간으로 변경되었으며 입력이 없을 때 완전히 투명해집니다.`,
                media: `<img src="https://raw.githubusercontent.com/Khassarion/VOD-Master/main/doc/img/new_timestamp_position_soop.png" alt="SOOP에서의 타임스탬프 위치" class="preview-image notif-img" onclick="openImageModal(this.src)">
                <img src="https://raw.githubusercontent.com/Khassarion/VOD-Master/main/doc/img/new_timestamp_position_chzzk.png" alt="CHZZK에서의 타임스탬프 위치" class="preview-image notif-img" onclick="openImageModal(this.src)">`,
            },
            { text: `이제 동기화 성공 시 검색창을 깔끔하게 정리합니다.` },
        ],
        bugfixes: [
            `CHZZK 페이지에서 SOOP 스트리머를 검색하기위한 창이 제대로 초기화되지않던 문제를 수정했습니다.`,
        ],
    },

    "1.5.0": {
        date: `2026.02.22`,
        blocks: [
            {
                heading: `새 기능: 타임라인 댓글 동기화`,
                items: [
                    `타임라인 댓글을 다른 스트리머 다시보기와 동기화할 때 변환할 수 있는 기능이 추가되었습니다.`,
                    `타임라인이 포함된 댓글의 우측상단에 표시된 <span class="ui-label">동기화할 때 이 타임라인을 변환</span>을 클릭하여 활성화하고 동기화를 진행하면 동기화된 다시보기 페이지에서 변환된 타임라인 댓글을 확인하고 미세조정, 복사를 할 수 있습니다. 아직은 SOOP에서만 가능합니다.`,
                ],
                media: `<img src="https://raw.githubusercontent.com/Khassarion/VOD-Master/main/doc/img/soop_toggle_timelineCommentSync.png" alt="타임라인 댓글 동기화 토글" class="preview-image notif-img" onclick="openImageModal(this.src)">`,
            },
            {
                heading: `이전 채팅 복원`,
                items: [
                    `이모티콘만으로 구성된 채팅을 복원 대상에서 제외 할 수 있는 기능이 추가되었습니다.`,
                    `복원된 채팅에 마우스를 올리면 표시되는 <code>~초 전</code> 툴팁을 클릭하여 해당 채팅이 발생한 시점으로 이동할 수 있습니다.`,
                ],
            },
        ],
        bugfixes: [
            `SOOP에서 다른 VOD로 변경되었을 때 기존 타임스탬프가 사라지던 문제를 해결했습니다.`,
            `일부 VOD에서 타임스탬프 오류가 발생하던 문제를 수정했습니다.`,
        ],
    },

    // README에는 따로 날짜가 기록되어 있지 않다 (1.5.0과 1.5.2 사이 어느 날).
    "1.5.1": {
        blocks: [
            { text: `복원된 이전 채팅이 발생한 시점으로 이동하는 기능이 채팅 전체 범위에 적용되던 문제를 수정했습니다.` },
        ],
    },

    "1.5.2": {
        date: `2026.03.03`,
        blocks: [
            {
                heading: `새 기능: 타임라인 편집`,
                items: [
                    `기존 기능인 타임라인 댓글 동기화 시 타임라인을 수정하고 복사하는 기능을 동기화하지 않고도 일반 댓글의 내용으로부터 가져올 수 있게 타임라인 편집 기능을 추가했습니다.`,
                    `타임라인이 포함된 댓글의 더보기 옵션(<span class="keyboard-shortcut"><kbd>⫶</kbd></span>)을 누르면 타임라인 편집 버튼이 나타납니다.`,
                ],
                media: `<div class="preview-images-row">
                    <img src="img/soop_timeline_edit_option.png" alt="타임라인 편집 버튼" class="preview-image" onclick="openImageModal(this.src)">
                    <img src="img/timeline_editor.png" alt="타임라인 편집기" class="preview-image" onclick="openImageModal(this.src)">
                </div>`,
            },
            {
                heading: `이전 채팅 복원`,
                items: [`이제 다음 영상 복원 구간이 0초에 도달하면 버튼이 비활성화됩니다.`],
            },
        ],
        bugfixes: [
            `복원된 이전 채팅이 발생한 시점으로 이동하는 기능이 채팅 전체 범위에 적용되던 문제를 수정했습니다.`,
        ],
    },

    "1.5.3": {
        date: `2026.03.16`,
        blocks: [
            {
                heading: `타임라인 편집기`,
                items: [`쉬프트를 누른 채로 미세조정 시 10초씩 증감됩니다.`],
                media: `<div class="preview-images-row">
                    <img src="img/timeline_editor_shiftKey.png" alt="타임라인 편집기 쉬프트 키" class="preview-image" onclick="openImageModal(this.src)">
                </div>`,
            },
            {
                heading: `새 기능: 현재 시간 삽입`,
                items: [`VOD 댓글 작성 및 수정 시 VOD의 현재 시점을 댓글 내용에 타임라인 형식으로 삽입합니다.`],
                media: `<div class="preview-images-row">
                    <img src="img/insertCurrentTime_demo.gif" alt="현재 시간 삽입 데모" class="preview-image" onclick="openImageModal(this.src)">
                </div>`,
            },
        ],
    },

    // README 원문에도 날짜가 "2026.03.??"로, 일자까지는 기록되어 있지 않다.
    "1.5.4": {
        date: `2026.03.??`,
        blocks: [
            { text: `이제 마이너 패치 이상일 경우에만 업데이트 알림이 표시됩니다.` },
        ],
    },

    "1.5.5": {
        date: `2026.03.18`,
        blocks: [
            { text: `핫픽스: 치지직에서 동기화를 시도할 때 오류가 발생하는 문제를 수정했습니다.` },
        ],
    },

    // 메인 목록 없이 버그 수정만 있던 패치.
    "1.5.7.1": {
        date: `2026.03.25`,
        blocks: [],
        bugfixes: [
            `복원된 이전 채팅이 발생한 시점으로 이동하는 기능이 채팅 전체 범위에 적용되던 문제를 수정했습니다.`,
        ],
    },

    "1.5.7": {
        date: `2026.03.24`,
        blocks: [
            { text: `본 프로그램의 이름이 VOD Synchronizer에서 VOD Master로 변경되었습니다.` },
            { text: `2026.3.24(화) SOOP 도메인 업데이트에 대응했습니다.` },
            {
                text: `버그 수정`,
                items: [
                    `[SOOP] 편집 VOD로 제작된 VOD에서 이전 채팅 복원 기능이 동작하지 않는 문제를 수정했습니다.`,
                    `[SOOP] VOD가 전체 공개가 아닌 경우 오류가 발생하는 문제를 수정했습니다.`,
                ],
            },
        ],
    },

    "1.6.0.0": {
        date: `2026.04.05`,
        blocks: [
            {
                heading: `새 기능: 개선된 편집 VOD 인터페이스`,
                items: [
                    `<strong>편집VOD 만들기</strong>를 누르면 공식 편집기 페이지로 바로 넘어가지 않고, 같은 화면에서 타임라인·편집 구간을 다루는 패널이 열립니다.`,
                    `구간 추가·순서 변경·타임라인 맞춤·분할(자르기)·타임라인 댓글에서 가져오기·테스트·게시 흐름 등 기존에 불편하던 부분을 손봤습니다.`,
                    `사용 방법은 <a href="https://khassarion.github.io/VOD-Master/doc/index.html#veditor" target="_blank" rel="noopener noreferrer">기능 소개 문서(편집 VOD 인터페이스)</a>에서 확인해 주세요.`,
                ],
                media: `<img src="https://raw.githubusercontent.com/Khassarion/VOD-Master/main/doc/img/veditor_overview.png" alt="편집 VOD 패널 개요" class="preview-image notif-img" onclick="openImageModal(this.src)">`,
            },
        ],
        bugfixes: [`SOOP 게시글 작성 페이지에서 오류가 나던 문제를 수정했습니다.`],
    },

    // 1.6.0.0과 내용이 완전히 같았던 패치 (원본 파일 제목에 "v1.6.0.0"이라고 잘못 적혀 있던 오타도 있었음).
    // 내용은 같지만 실제로 나온 날은 다르다.
    "1.6.0.1": { alias: "1.6.0.0", date: `2026.04.26` },

    "1.6.1.0": {
        date: `2026.06.25`,
        blocks: [
            {
                heading: `새 기능: SOOP 다시보기 순 조회수 표시`,
                items: [`다시보기의 경우 조회수 숫자에 마우스를 올리면 순 조회수가 표시됩니다.`],
                media: `<img src="img/soop_reviewVOD_pureViewCount.png" alt="SOOP 다시보기 순 조회수 표시" class="preview-image notif-img" onclick="openImageModal(this.src)">`,
            },
            {
                heading: `이전 채팅 복원: 자동 복원 옵션`,
                items: [
                    `재생 시점이 바뀌어 복원 버튼이 생성될 때 1회 자동으로 복원할 수 있습니다. (기본값: 사용 안 함)`,
                    `자동 복원 사용 여부와 자동 복원 구간은 설정(⚙️)에서 조절할 수 있습니다.`,
                ],
                media: `<img src="img/soop_prevChatViewer_autoRestoreSetting.png" alt="이전 채팅 자동 복원 설정" class="preview-image notif-img" onclick="openImageModal(this.src)">`,
            },
        ],
        bugfixes: [`[타 플랫폼과 동기화] CHZZK 검색창이 보이지 않던 문제를 수정했습니다.`],
    },

    "1.6.1.1": { alias: "1.6.1.0", date: `2026.07.07` },
    "1.6.1.2": { alias: "1.6.1.0", date: `2026.07.12` },
    "1.6.1.3": { alias: "1.6.1.0", date: `2026.07.12` },

    // 메인 목록은 원본에서도 주석으로 가려져 있었음 (버그 수정만 공지).
    "1.6.1.4": {
        date: `2026.07.19`,
        blocks: [],
        bugfixes: [`CHZZK 업데이트로 CHZZK과 동기화하는 버튼이 생성되지 않던 문제를 수정했습니다.`],
    },

    "1.7.0.0": {
        date: `2026.08.14`,
        blocks: [
            {
                heading: `새 기능: 라이브 중 VOD 시청 알림`,
                tag: `SOOP`,
                items: [
                    `라이브 중인 본인이 클립·캐치·편집·업로드 VOD를 음소거 해제 상태로 보면, 업로더에게 시청 시작을 알려 줍니다. (다시보기, 내 영상 제외)`,
                    `알림 방식: <b>UP 하기</b>(기본 ON) · <b>댓글 등록</b>(기본 OFF, 문구 변경 가능)`,
                    `설정에서 ON/OFF 가능. 알림 후 우측 하단 안내 제공.`,
                    `자세한 소개는 <a href="live_watch_notify_intro.html" target="_blank" rel="noopener noreferrer">여기</a>를 읽어 보세요`,
                ],
            },
            {
                heading: `새 기능: 다음 영상 자동 재생 방지`,
                tag: `SOOP`,
                items: [
                    `VOD 재생이 끝날 때 다음 영상으로 자동으로 넘어가지 않게 합니다. (다른 페이지에 삽입된 VOD 포함)`,
                    `VOD 재생 바의 자동 재생 활성화/비활성화 설정과 별개로 동작합니다.`,
                    `설정에서 ON/OFF할 수 있습니다. (기본 ON)`,
                ],
            },
            {
                heading: `설정 UX`,
                items: [`이제 확장 아이콘 클릭 시 새 탭에서 설정 페이지가 열립니다.`],
            },
        ],
    },

    "1.7.0.1": { alias: "1.7.0.0", date: `2026.08.14` },
    "1.7.0.2": { alias: "1.7.0.0", date: `2026.08.14` },
    "1.7.0.3": { alias: "1.7.0.0", date: `2026.08.20` },
    "1.7.0.4": { alias: "1.7.0.0", date: `2026.09.01` },

    "1.8.0.0": {
        date: `2026.09.27`,
        blocks: [
            {
                heading: `새 기능: 클립 탐색기`,
                tag: `SOOP`,
                // 영상이라 notif-img 대상이 아니고, display:block이 더 필요해서 그대로 인라인으로 둔다.
                leadMedia: `<video src="img/soop_clip_explorer.mp4" autoplay muted loop playsinline preload="auto" aria-label="클립 탐색기 사용 예" style="display: block; width: 100%; max-width: 100%; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-top: 8px;"></video>`,
                items: [
                    `<b>다시보기</b> 플레이어 페이지의 유저 클립 버튼 우측의 <b>클립 탐색기</b> 버튼을 눌러 클립 탐색을 시작합니다.<br><img src="img/soop_clip_explorer_open_clip_explorer_button.png" alt="클립 탐색기 버튼 (유저 클립 버튼 오른쪽)" class="preview-image notif-img" onclick="openImageModal(this.src)">`,
                    `설정에서 ON/OFF할 수 있습니다. (기본 ON)`,
                    `자세한 소개는 <a href="index.html#clipmap" target="_blank" rel="noopener noreferrer">여기</a>를 읽어 보세요`,
                ],
            },
            {
                heading: `설정 화면 개선`,
                items: [`저장 버튼이 화면 아래에 항상 보이고, 저장하지 않은 변경사항이 있으면 안내 문구가 표시됩니다.`],
            },
        ],
    },

    "1.8.0.1": {
        date: `2026.09.30`,
        blocks: [
            {
                heading: `클립 탐색기 개선`,
                tag: `SOOP`,
                items: [
                    `패널 안에 <b>새 창으로 보기</b> 버튼이 추가되어, 별도 창으로 분리해서 볼 수 있습니다.`,
                    `클립·캐치 목록이 이제 기본적으로 접힌 채로 열립니다. (목록 펴기로 펼칠 수 있어요)`,
                    `패널을 더 작게 줄일 수 있습니다.`,
                    `<b>몰린 곳</b>을 재생 시간/라이브 시각 선택 버튼 옆으로 옮겼습니다.`,
                    `자세한 소개는 <a href="index.html#clipmap" target="_blank" rel="noopener noreferrer">여기</a>를 읽어 보세요`,
                ],
            },
        ],
    },

    "1.8.0.2": {
        date: `2026.10.01`,
        blocks: [
            {
                heading: `버그 수정`,
                tag: `SOOP`,
                items: [`다시보기 <b>순 조회수 표시</b>가 극장모드·전체화면 상태로 새로고침했을 때 적용되지 않던 문제를 수정했습니다.`],
            },
        ],
    },

    "1.8.1.0": {
        date: `2026.11.08`,
        blocks: [
            {
                heading: `중요 버그 수정`,
                tag: `SOOP`,
                items: [
                    `최근 날짜 (2026년 11월 6일 경 이후의) 다시보기와 동기화하지 못하던 문제를 수정했습니다.`,
                    `Sync VOD로 날짜 기준 다시보기를 찾을 때 60개가 넘는 경우에 동기화가 실패할 수 있던 문제도 함께 수정했습니다.`,
                ],
            },
            {
                heading: `새 기능: 방송 별별통계 그래프 개선`,
                tag: `SOOP`,
                items: [
                    `방송 별별통계의 <b>채팅 수</b>, <b>유저 수</b>, <b>UP</b> 항목을 선택하면 나오는 그래프를 개선합니다.`,
                    `그래프에 마우스를 올리면 시간과 값이 나오고, 클릭하면 그 시점으로 이동합니다.`,
                    `설정에서 ON/OFF할 수 있습니다. (기본 ON)`,
                    `자세한 설명은 <a href="index.html#statgraph" target="_blank" rel="noopener noreferrer">여기</a>에서 확인할 수 있습니다.`,
                ],
            },
        ],
    },

    "1.8.2.0": {
        date: `2026.11.17`,
        blocks: [
            {
                heading: `<a target="_blank" href="https://sotong.sooplive.com/?board_type=servicenotice&work=view&b_no=10221&page=1&check_title=&check_content=">SOOP 공식 업데이트</a> 대응`,
                tag: `SOOP`,
                items: [
                    `<b>월간 열혈팬 뱃지 구분:</b> 이전 채팅 복원 시 누적 열혈팬과 월간 열혈팬 뱃지를 구분해서 표시합니다. 둘 다 해당하면 누적 · 월간 열혈팬 뱃지로 표시됩니다.`,
                    `<b>이전 채팅 복원 시점을 보정:</b> 재생 시점 변경 시 최근 30초 채팅을 자동으로 복원해주는 패치에 맞춰, 복원 기능이 그 이전 시점부터 복원하도록 수정했습니다. (중복 복원 방지)`,
                ],
            },
        ],
    },

    "1.8.2.2": {
        date: `2026.12.06`,
        blocks: [
            {
                heading: `버그 수정`,
                tag: `크롬 확장`,
                items: [`<b>타 플랫폼과 동기화</b>, <b>RP 닉네임 사전</b>, <b>타임스탬프 표시</b> 기능을 설정에서 꺼둔 경우에도, 페이지를 새로 불러올 때 잠깐 나타났다가 사라지는 문제를 수정했습니다.`],
            },
            {
                heading: `업데이트 알림 화면 개선`,
                items: [`이전·다음 버튼과 버전 선택 드롭다운이 추가되어, 지난 업데이트 내역도 바로 확인할 수 있습니다.`],
            },
        ],
    },
};
