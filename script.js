const works = [
    { id: "PKG-01", title: "果然再生香氛系列海報", category: "包裝設計", img: "images/pkg_01.jpg" },
    { id: "PKG-02", title: "果然再生香氛系列擴香精油", category: "包裝設計", img: "images/pkg_02.jpg" },

    { id: "VIS-01", title: "橫幅廣告", category: "視覺傳達", img: "images/vis_01.jpg" },
    { id: "VIS-02", title: "瓩設計獎資訊圖表", category: "視覺傳達", img: "images/vis_02.jpg" },
    { id: "VIS-03", title: "醫療廢棄物資訊圖表", category: "視覺傳達", img: "images/vis_03.jpg" },
    { id: "VIS-04", title: "電影海報設計", category: "視覺傳達", img: "images/vis_04.jpg" },
    { id: "VIS-05", title: "平面廣告設計", category: "視覺傳達", img: "images/vis_05.jpg" },

    { id: "TYP-01", title: "設計相關行業名稱", category: "字體設計", img: "images/typ_01.jpg" },
    { id: "TYP-02", title: "飲食相關行業名稱", category: "字體設計", img: "images/typ_02.jpg" },
    { id: "TYP-03", title: "寵物醫療相關行業名稱", category: "字體設計", img: "images/typ_03.jpg" },
    { id: "TYP-04", title: "明體字", category: "字體設計", img: "images/typ_04.jpg" },
    { id: "TYP-05", title: "黑體字", category: "字體設計", img: "images/typ_05.jpg" },

    { id: "MMP-01", title: "名畫家臨摹自畫像", category: "多媒材繪畫/設計繪畫", img: "images/mmp_01.jpg" },
    { id: "MMP-02", title: "超現實風格創作", category: "多媒材繪畫/設計繪畫", img: "images/mmp_02.jpg" },
    { id: "MMP-03", title: "壓克力顏料多義圖形表現", category: "多媒材繪畫/設計繪畫", img: "images/mmp_03.jpg" },
    { id: "MMP-04", title: "粉彩水果畫", category: "多媒材繪畫/設計繪畫", img: "images/mmp_04.jpg" },

    { id: "PT-01", title: "個人名片設計", category: "印刷工藝/印刷學與設計", img: "images/pt_01.jpg" },
    { id: "PT-02", title: "巨大誌正面", category: "印刷工藝/印刷學與設計", img: "images/pt_02.jpg" },
    { id: "PT-03", title: "巨大誌反面", category: "印刷工藝/印刷學與設計", img: "images/pt_03.jpg" },
    { id: "PT-04", title: "手縫手工書", category: "印刷工藝/印刷學與設計", img: "images/pt_04.jpg" },

    { id: "LD-01", title: "喫茶店海報", category: "編排設計", img: "images/ld_01.jpg" },
    { id: "LD-02", title: "喫茶店摺頁排版", category: "編排設計", img: "images/ld_02.jpg" },
    { id: "LD-03", title: "出發!大邱釜山書冊", category: "編排設計", img: "images/ld_03.jpg" },
    { id: "LD-04", title: "出發!大邱釜山企劃書", category: "編排設計", img: "images/ld_04.jpg" },

    { id: "BDS-01", title: "石膏像練習", category: "基礎設計素描/創意設計素描", img: "images/bds_01.jpg" },
    { id: "BDS-02", title: "人物半身速寫", category: "基礎設計素描/創意設計素描", img: "images/bds_02.jpg" },
    { id: "BDS-03", title: "人像石膏模型", category: "基礎設計素描/創意設計素描", img: "images/bds_03.jpg" },
    { id: "BDS-04", title: "有紋理的靜物素描", category: "基礎設計素描/創意設計素描", img: "images/bds_04.jpg" },
    { id: "BDS-05", title: "幾何元素的素描構圖設計", category: "基礎設計素描/創意設計素描", img: "images/bds_05.jpg" },
    { id: "BDS-06", title: "有機元素的素描構圖設計", category: "基礎設計素描/創意設計素描", img: "images/bds_06.jpg" },
    { id: "BDS-07", title: "紙捲蠟筆靜物素描", category: "基礎設計素描/創意設計素描", img: "images/bds_07.jpg" },
    { id: "BDS-08", title: "靜物創意構成創作", category: "基礎設計素描/創意設計素描", img: "images/bds_08.jpg" },

    { id: "CG-01", title: "創意Banner設計", category: "電繪影像處理/二維電腦繪圖", img: "images/cg_01.jpg" },
    { id: "CG-02", title: "商業海報練習", category: "電繪影像處理/二維電腦繪圖", img: "images/cg_02.jpg" },
    { id: "CG-03", title: "有字的商業海報", category: "電繪影像處理/二維電腦繪圖", img: "images/cg_03.jpg" },
    { id: "CG-04", title: "無字的商業海報", category: "電繪影像處理/二維電腦繪圖", img: "images/cg_04.jpg" },

    { id: "FRT-01", title: "鏡面狗氣球", category: "平面表現技法", img: "images/frt_01.jpg" },
    { id: "FRT-02", title: "倒水的透明塑膠瓶與玻璃杯", category: "平面表現技法", img: "images/frt_02.jpg" },
    { id: "FRT-03", title: "一堆鮮魚", category: "平面表現技法", img: "images/frt_03.jpg" },
    { id: "FRT-04", title: "三種不同的眼睛", category: "平面表現技法", img: "images/frt_04.jpg" },
    { id: "FRT-05", title: "可頌", category: "平面表現技法", img: "images/frt_05.jpg" },
    { id: "FRT-06", title: "101大樓", category: "平面表現技法", img: "images/frt_06.jpg" },
    { id: "FRT-07", title: "冰塊", category: "平面表現技法", img: "images/frt_07.jpg" },
    { id: "FRT-08", title: "樹木", category: "平面表現技法", img: "images/frt_08.jpg" },
    { id: "FRT-09", title: "草地上的菇", category: "平面表現技法", img: "images/frt_09.jpg" },
    { id: "FRT-10", title: "有臉的模特", category: "平面表現技法", img: "images/frt_10.jpg" },
    { id: "FRT-11", title: "無臉的模特", category: "平面表現技法", img: "images/frt_11.jpg" },
    { id: "FRT-12", title: "馬卡龍", category: "平面表現技法", img: "images/frt_12.jpg" },
    { id: "FRT-13", title: "鯨魚", category: "平面表現技法", img: "images/frt_13.jpg" },

    { id: "BD-01", title: "線的表現", category: "基本設計/構成設計", img: "images/bd_01.jpg" },
    { id: "BD-02", title: "點的觀察", category: "基本設計/構成設計", img: "images/bd_02.jpg" },
    { id: "BD-03", title: "點的構成", category: "基本設計/構成設計", img: "images/bd_03.jpg" },

    { id: "DP-01", title: "A5橫式12月月曆", category: "數位出版", img: "images/dp_01.jpg" },
    { id: "DP-02", title: "繞圖排文左半", category: "數位出版", img: "images/dp_02.jpg" },
    { id: "DP-03", title: "繞圖排文右半", category: "數位出版", img: "images/dp_03.jpg" }
];

const shelfGrid = document.getElementById("shelf-grid");
const displayScreen = document.getElementById("display-screen");
const categorySelect = document.getElementById("category-select");
const btnRandom = document.getElementById("btn-random");
const btnReset = document.getElementById("btn-reset");
const pickupSlot = document.getElementById("pickup-slot");

const modalOverlay = document.getElementById("modal-overlay");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalCode = document.getElementById("modal-code");
const closeModal = document.getElementById("close-modal");

function renderWorks(list) {
    shelfGrid.innerHTML = "";
    displayScreen.textContent = `DISPLAYING / ${list.length} ITEMS`;

    list.forEach(work => {
        const card = document.createElement("div");
        card.className = "item-card";
        card.innerHTML = `
            <img src="${work.img}" alt="${work.title}" onerror="this.src='https://via.placeholder.com/300x200/1e293b/94a3b8?text=${work.id}'">
            <span class="item-code">${work.id}</span>
            <p class="item-title">${work.title}</p>
        `;
        card.addEventListener("click", () => openWorkModal(work));
        shelfGrid.appendChild(card);
    });

    gsap.killTweensOf(".item-card");
    gsap.fromTo(".item-card",
        { opacity: 0, y: 18 },
        {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.02,
            ease: "power2.out",
            clearProps: "transform"
        }
    );
}

function openWorkModal(work) {
    displayScreen.textContent = `DISPENSED: ${work.id}`;
    modalImg.src = work.img;
    modalTitle.textContent = work.title;
    modalCategory.textContent = work.category;
    modalCode.textContent = `編號：${work.id}`;
    modalOverlay.classList.add("show");

    gsap.killTweensOf(".modal-box");
    gsap.fromTo(".modal-box",
        { y: -120, opacity: 0, scale: 0.92 },
        {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.8)"
        }
    );
}

categorySelect.addEventListener("change", (e) => {
    const selected = e.target.value;
    if (selected === "all") {
        renderWorks(works);
    } else {
        const filtered = works.filter(w => w.category === selected);
        renderWorks(filtered);
    }
});

function pickRandom() {
    if (works.length === 0) return;
    const randomWork = works[Math.floor(Math.random() * works.length)];
    openWorkModal(randomWork);
}
btnRandom.addEventListener("click", pickRandom);
pickupSlot.addEventListener("click", pickRandom);

btnReset.addEventListener("click", () => {
    categorySelect.value = "all";
    renderWorks(works);
});

renderWorks(works);

function closeWorkModal() {
    modalOverlay.classList.remove("show");
}

if (closeModal) {
    closeModal.addEventListener("click", (e) => {
        e.stopPropagation();
        closeWorkModal();
    });
}

if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
            closeWorkModal();
        }
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("show")) {
        closeWorkModal();
    }
});