// update_notifications_data.js에 있는 버전별 "데이터"를 실제 HTML로 조립한다.
// 데이터는 구조화된 필드(heading/tag/items 등)만 가지고 있고, 반복되는 마크업(클래스, 인라인 스타일,
// 토글 버튼 뼈대 등)은 전부 여기서 만든다 — 버전이 늘어도 데이터 파일에 HTML을 베껴 쓸 필요가 없다.

// block 하나 = changes-list의 <li> 하나. 전부 선택 필드이며 조합해서 쓴다.
function renderNotificationBlock(block) {
    const headingHtml = block.heading
        ? '<strong>' + block.heading + '</strong>'
            + (block.tag ? ' <span style="color:#888; font-size:13px;">(' + block.tag + ')</span>' : '')
        : '';
    const textHtml = block.text
        ? (headingHtml ? ' ' + block.text : block.text)
        : '';
    const leadMediaHtml = block.leadMedia ? '\n                ' + block.leadMedia : '';
    const itemsHtml = (block.items && block.items.length)
        ? '\n                <ul class="bug-fix-list" style="margin-top: 8px; margin-bottom: 8px;">\n'
            + block.items.map(function (item) { return '                    <li>' + item + '</li>\n'; }).join('')
            + '                </ul>'
        : '';
    const mediaHtml = block.media ? '\n                ' + block.media : '';
    return '            <li>\n                ' + headingHtml + textHtml + leadMediaHtml + itemsHtml + mediaHtml + '\n            </li>\n';
}

// "버그 수정 내역 보기"로 접고 펴는 별도 섹션 (update_notification_common.js의 toggleBugFix가 토글한다).
function renderBugfixSection(items) {
    if (!items || !items.length) return '';
    return '\n        <div class="bug-fix-section" id="bugFixSection">\n'
        + '            <div class="bug-fix-toggle" onclick="toggleBugFix()">\n'
        + '                <span class="bug-fix-icon">▶</span>\n'
        + '                <span>버그 수정 내역 보기</span>\n'
        + '            </div>\n'
        + '            <div class="bug-fix-content">\n'
        + '                <ul class="bug-fix-list">\n'
        + items.map(function (item) { return '                    <li>' + item + '</li>\n'; }).join('')
        + '                </ul>\n'
        + '            </div>\n'
        + '        </div>';
}

// 모든 버전에 공통으로 붙는 마무리 안내문. 버전마다 다를 일이 없으니 데이터에는 두지 않는다.
function renderFooter() {
    return '\n        <p style="margin-top: 16px; font-size: 14px; color: #555;">VOD Master에 어떤 기능들이 있는지'
        + ' <a href="https://khassarion.github.io/VOD-Master/doc/index.html" target="_blank" rel="noopener noreferrer">알아보세요</a>.</p>';
}

// entry: { blocks?, bugfixes? } -> 조립된 HTML 문자열
function renderNotificationEntry(entry) {
    const blocksHtml = (entry.blocks || []).map(renderNotificationBlock).join('');
    return '<ul class="changes-list" id="changesList">\n' + blocksHtml + '        </ul>'
        + renderBugfixSection(entry.bugfixes)
        + renderFooter();
}
