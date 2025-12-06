// ============================
//   Entry Custom Plugin
// ============================

(function() {

    // 1. 플러그인 이름
    const pluginId = "myPlugin";

    // 2. 새 카테고리 추가
    const categoryColor = "#4C8BF5";
    const categoryName = "사용자블록";

    // Register category
    Entry.staticBlocks.push({
        category: categoryName,
        blocks: []
    });

    Entry.variableContainer.categories.push(categoryName);
    Entry.variableContainer.updateList();

    // 3. 숨겨진 stop_run 블록 불러오기
    const stopRunBlock = Entry.block.stop_run;
    if (stopRunBlock) {
        Entry.staticBlocks.find(c => c.category === categoryName).blocks.push("stop_run");
    }

    // 4. follow_popup 블록 추가
    Entry.block.follow_popup = {
        color: categoryColor,
        skeleton: "basic",
        statements: [],
        params: [],
        events: {},
        def: {},
        paramsKeyMap: {},
        class: pluginId,
        func: (sprite, script) => {
            alert("팔로우 해주세요!");
            return script.callReturn();
        }
    };

    Entry.staticBlocks.find(c => c.category === categoryName).blocks.push("follow_popup");

    // 5. 엔트리 메뉴 리로드
    setTimeout(() => {
        if (Entry.playground && Entry.playground.blockMenu) {
            Entry.playground.blockMenu._generateCategory();
            Entry.playground.blockMenu._updateSelectedCategory();
        }
    }, 200);

})();
