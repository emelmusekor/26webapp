// 바탕화면 미션: 지금 있는 앱과 파일로 하나씩 해 보고 배지를 받음
export const MISSION_KEY = "digiteracy-desktop-missions";

export const MISSIONS = [
  { id: "move", badge: "파일 정리", task: "연습.txt를 끌어서 학습 폴더에 넣어요.", learned: "파일을 폴더에 모아 두면 나중에 찾기 쉬워요.", targets: [".desktop-doc-file", ".desktop-folder-drop"] },
  { id: "trash", badge: "휴지통", task: "임시.tmp를 끌어서 휴지통에 버려요.", learned: "진짜 컴퓨터에서는 휴지통을 비우기 전까지 다시 꺼낼 수 있어요.", targets: [".desktop-temp-file", ".desktop-trash-drop"] },
  { id: "note", badge: "메모 저장", task: "메모장을 열고 한 줄을 쓴 다음 저장해요.", learned: "저장을 해야 창을 닫아도 파일로 남아요.", targets: [".desktop-icon[data-open-app='notepad']", "[data-save-note]"] },
  { id: "paint", badge: "그림 저장", task: "그림판에 그림을 그리고 저장해요.", learned: "저장한 그림은 그림.png라는 파일이 돼요. png는 그림 파일이에요.", targets: [".desktop-icon[data-open-app='paint']", "[data-save-paint]"] },
  { id: "calc", badge: "계산", task: "계산기로 24 + 18을 계산해요.", learned: "컴퓨터의 계산은 = 을 누르는 순간 바로 끝나요.", targets: [".desktop-icon[data-open-app='calculator']"] },
  { id: "module", badge: "첫 활동", task: "ICT 연습 폴더를 열고 활동 하나를 끝까지 해요.", learned: "이제 다른 폴더의 활동도 골라 해 보세요.", targets: [".desktop-icon[data-open-area='ict']"] },
];

export function loadMissions() {
  try {
    return JSON.parse(localStorage.getItem(MISSION_KEY) || "{}");
  } catch {
    return {};
  }
}

export function createMissions(root, { onBadge } = {}) {
  let shown = null; // 방금 마친 미션 (배지를 보여 주는 동안)

  function render() {
    const done = loadMissions();
    const card = root.querySelector(".mission-card");
    if (!card) return;
    root.querySelectorAll(".mission-target").forEach((node) => node.classList.remove("mission-target"));
    const next = MISSIONS.find((mission) => !done[mission.id]);
    const slots = MISSIONS.map((mission) => `<i class="${done[mission.id] ? "got" : mission === next ? "now" : ""}" title="${mission.badge}"></i>`).join("");
    let body;
    if (shown) {
      body = `<div class="mission-text"><strong>'${shown.badge}' 배지를 받았어요</strong><p>${shown.learned}</p></div>
        <button type="button" class="mission-next">${next ? "다음 미션" : "확인"}</button>`;
    } else if (next) {
      body = `<div class="mission-text"><strong>${Object.keys(done).length ? "다음 미션" : "첫 미션"}</strong><p>${next.task}</p></div>`;
      next.targets.forEach((selector) => root.querySelector(selector)?.classList.add("mission-target"));
    } else {
      body = `<div class="mission-text"><strong>바탕화면 미션을 모두 마쳤어요</strong><p>폴더를 열어 하고 싶은 활동을 골라요.</p></div>`;
    }
    card.classList.toggle("got-badge", Boolean(shown));
    card.innerHTML = `${body}<div class="mission-slots" aria-label="배지 ${Object.keys(done).length}개 / ${MISSIONS.length}개">${slots}</div>`;
    card.querySelector(".mission-next")?.addEventListener("click", () => {
      shown = null;
      render();
    });
  }

  function complete(id) {
    const done = loadMissions();
    if (done[id]) return;
    done[id] = new Date().toISOString();
    localStorage.setItem(MISSION_KEY, JSON.stringify(done));
    shown = MISSIONS.find((mission) => mission.id === id);
    render();
    onBadge?.();
  }

  return { render, complete };
}
