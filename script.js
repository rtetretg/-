const cards = [
    { name: "愚者", message: "新的開始正在等著你", img: "img/fool.jpg" },
    { name: "戀人", message: "關係與選擇是重點", img: "img/lover.jpg" },
    { name: "命運之輪", message: "轉變即將到來", img: "img/wheel.jpg" },
    { name: "女祭司", message: "相信你的直覺", img: "img/priestess.jpg" },
    { name: "太陽", message: "成功與快樂", img: "img/sun.jpg" }
];

function flipCard() {
    const random = Math.floor(Math.random() * cards.length);
    const card = cards[random];

    const cardBack = document.getElementById("cardBack");
    cardBack.innerHTML = `
        <img src="${card.img}" alt="${card.name}">
        <p>${card.name}：${card.message}</p>
    `;

    const cardDiv = document.querySelector(".card");
    cardDiv.classList.add("flip");

    // 翻牌動畫後更新文字
    setTimeout(() => {
        document.getElementById("cardResult").innerText = `${card.name}：${card.message}`;
    }, 1000);

    // 3秒後自動翻回
    setTimeout(() => {
        cardDiv.classList.remove("flip");
    }, 3000);
}
