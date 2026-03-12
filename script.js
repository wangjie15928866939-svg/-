// 1. 定义塔罗牌数据
const tarotCards = [
  {
    id: 0,
    name: "0 - 愚者",
    image: "images/愚者.jpg", // 对应images文件夹里的图片名
    upright: "正位：自由、冒险、新开始、天真烂漫。代表你正处于人生的新阶段，不必害怕未知，跟随内心的直觉前行，拥有无限可能。",
    reversed: "逆位：鲁莽、冲动、逃避现实、缺乏责任感。提醒你不要盲目冒险，需理性思考选择，避免因天真犯下不必要的错误。"
  },
  {
    id: 1,
    name: "1 - 魔术师",
    image: "images/魔术师.jpg",
    upright: "正位：创造力、行动力、掌控局面、沟通力。你拥有实现目标的所有资源（土水火风四元素），只需勇敢行动就能达成心愿。",
    reversed: "逆位：缺乏自信、行动力不足、资源浪费、欺骗。需重新审视自身能力，避免空想，警惕他人的虚假承诺或自身的自我欺骗。"
  },
  {
    id: 2,
    name: "2 - 女祭司",
    image: "images/女祭司.jpg",
    upright: "正位：直觉、智慧、内心平静、隐秘的知识。相信你的直觉，答案藏在内心深处，耐心等待就能获得指引。",
    reversed: "逆位：情绪化、忽视直觉、信息闭塞、过度保守。需冷静下来倾听内心声音，不要固执己见，适当开放自己的心态。"
  },
  {
    id: 3,
    name: "3 - 女皇",
    image: "images/女皇.jpg",
    upright: "正位：丰收、幸福、滋养、创造力、人际关系和谐。代表生活中的美好与富足，情感和物质层面都能得到满足。",
    reversed: "逆位：缺乏安全感、过度放纵、情绪失控、依赖他人。需平衡生活，珍惜拥有的一切，建立独立的自我价值。"
  },
  {
    id: 4,
    name: "4 - 皇帝",
    image: "images/皇帝.jpg",
    upright: "正位：权威、秩序、领导力、稳定、责任感。你具备掌控局面的能力，需坚定决策，用理性和规则守护自己的目标。",
    reversed: "逆位：专制、固执、缺乏自律、独断专行。需学会灵活变通，听取他人建议，避免因刚愎自用导致失败。"
  },
  {
    id: 5,
    name: "5 - 教皇",
    image: "images/教皇.jpg",
    upright: "正位：传统、信仰、导师、智慧传承、社会规范。代表你能获得权威人士的指导，或需要遵循既定规则获得成长。",
    reversed: "逆位：教条、盲从、叛逆、缺乏主见。需打破僵化的思维，相信自己的判断，不要盲目跟随他人的脚步。"
  },
  {
    id: 6,
    name: "6 - 恋人",
    image: "images/恋人.jpg",
    upright: "正位：爱情、选择、合作、和谐、灵魂伴侣。代表重要的情感选择，或人际关系中的相互理解与支持。",
    reversed: "逆位：抉择困难、背叛、沟通不畅、情感失衡。需正视关系中的问题，坦诚沟通，避免因逃避导致关系破裂。"
  },
  {
    id: 7,
    name: "7 - 战车",
    image: "images/战车.jpg",
    upright: "正位：勇气、掌控、胜利、行动力、克服障碍。你拥有强大的意志力，能战胜困难，朝着目标稳步前进。",
    reversed: "逆位：失控、冲突、缺乏方向、半途而废。需调整心态，整合自身矛盾，避免因急躁导致失败。"
  },
  {
    id: 8,
    name: "8 - 力量",
    image: "images/力量.jpg",
    upright: "正位：勇气、温柔、内在力量、坚韧、包容。真正的强大不是对抗，而是用爱和耐心化解冲突。",
    reversed: "逆位：软弱、自卑、滥用力量、失控。需正视自己的恐惧，相信内在的力量，避免用极端方式解决问题。"
  },
  {
    id: 9,
    name: "9 - 隐士",
    image: "images/隐士.jpg",
    upright: "正位：独处、反思、智慧、内省、寻求真理。需要暂时远离喧嚣，向内探索，才能找到真正的答案。",
    reversed: "逆位：孤独、逃避、固执、拒绝帮助。需学会平衡独处与社交，不要因封闭自己错过重要的指引。"
  },
  {
    id: 10,
    name: "10 - 命运之轮",
    image: "images/命运之轮.jpg",
    upright: "正位：变化、机遇、命运、循环、顺其自然。事情正朝着好的方向发展，接受生命的循环，顺势而为。",
    reversed: "逆位：停滞、抗拒变化、厄运、恶性循环。需主动打破僵化的状态，积极调整心态，迎接新的可能。"
  },
  {
    id: 11,
    name: "11 - 正义",
    image: "images/正义.jpg",
    upright: "正位：公平、公正、平衡、责任、因果。你的付出会得到应有的回报，需以客观公正的态度面对问题。",
    reversed: "逆位：不公、偏见、逃避责任、失衡。需正视自己的错误，承担应有的责任，避免因偏袒导致后果。"
  },
  {
    id: 12,
    name: "12 - 倒吊人",
    image: "images/倒吊人.jpg",
    upright: "正位：牺牲、等待、视角转换、放下执念。暂时的付出和等待会带来新的视角，学会放下才能获得成长。",
    reversed: "逆位：逃避、自私、不愿付出、徒劳无功。需正视问题，不要逃避责任，盲目牺牲只会让自己陷入困境。"
  },
  {
    id: 13,
    name: "13 - 死神",
    image: "images/死神.jpg",
    upright: "正位：结束、转变、重生、放下过去。旧的事物即将结束，新的开始正在到来，坦然接受变化是最好的选择。",
    reversed: "逆位：抗拒改变、沉溺过去、恐惧结束、停滞不前。需勇敢面对失去，不要执着于过去，才能迎接新的未来。"
  },
  {
    id: 14,
    name: "14 - 节制",
    image: "images/节制.jpg",
    upright: "正位：平衡、调和、耐心、自我控制、疗愈。需平衡生活中的各个方面，用温和的方式解决问题。",
    reversed: "逆位：失衡、放纵、急躁、自我毁灭。需调整生活节奏，克制欲望，避免因过度放纵导致失控。"
  },
  {
    id: 15,
    name: "15 - 恶魔",
    image: "images/恶魔.jpg",
    upright: "正位：诱惑、欲望、束缚、沉迷、物质主义。提醒你警惕眼前的诱惑，不要被欲望绑架，失去自由。",
    reversed: "逆位：摆脱束缚、觉醒、克服欲望、回归自我。你有能力挣脱负面的影响，重新掌控自己的人生。"
  },
  {
    id: 16,
    name: "16 - 塔",
    image: "images/塔.jpg",
    upright: "正位：毁灭、意外、颠覆、真相暴露。旧的结构崩塌，虽然痛苦，但能让你看清真相，重建更稳固的基础。",
    reversed: "逆位：逃避现实、勉强维持、缓慢的改变。需主动面对问题，不要勉强维持虚假的稳定，早改变早解脱。"
  },
  {
    id: 17,
    name: "17 - 星星",
    image: "images/星星.jpg",
    upright: "正位：希望、疗愈、灵感、信仰、未来可期。即使身处困境，也不要失去希望，美好的未来正在向你靠近。",
    reversed: "逆位：绝望、失去信心、灵感枯竭、自我怀疑。需重新找回内心的希望，相信自己的价值，不要被负面情绪打败。"
  },
  {
    id: 18,
    name: "18 - 月亮",
    image: "images/月亮.jpg",
    upright: "正位：潜意识、恐惧、幻觉、直觉、隐藏的真相。需关注自己的潜意识，正视内心的恐惧，看清事物的本质。",
    reversed: "逆位：摆脱恐惧、看清真相、走出迷茫、直面现实。你有能力克服内心的不安，看清虚假的表象。"
  },
  {
    id: 19,
    name: "19 - 太阳",
    image: "images/太阳.jpg",
    upright: "正位：快乐、成功、活力、光明、真相。代表一切都会好起来，充满活力和希望，收获属于自己的成功。",
    reversed: "逆位：悲伤、失败、隐藏的问题、缺乏活力。需正视生活中的问题，调整心态，重新找回阳光的自己。"
  },
  {
    id: 20,
    name: "20 - 审判",
    image: "images/审判.jpg",
    upright: "正位：觉醒、重生、自我反省、新的机会。你将迎来自我审视的时刻，做出正确的选择就能获得新生。",
    reversed: "逆位：逃避反省、拒绝改变、错失机会、后悔。需正视自己的过去，勇敢做出改变，不要错过重要的机会。"
  },
  {
    id: 21,
    name: "21 - 世界",
    image: "images/世界.jpg",
    upright: "正位：完成、圆满、成功、旅行、整合。代表一个阶段的完美结束，你将收获成果，开启新的旅程。",
    reversed: "逆位：不完整、失败、停滞、缺乏整合。需反思过程中的不足，弥补缺失的部分，才能获得真正的圆满。"
  }
];


// 获取页面元素
const drawBtn = document.getElementById("drawCardBtn");
const cardImg = document.getElementById("cardImage");
const cardName = document.getElementById("cardName");
const cardMeaning = document.getElementById("cardMeaning");

// 抽牌核心逻辑（含翻牌动画+防重复点击）
drawBtn.addEventListener("click", () => {
  // 1. 防重复点击：如果按钮已禁用，直接返回
  if (drawBtn.disabled) return;

  // 2. 按钮状态修改+牌面旋转动画
  drawBtn.disabled = true;
  drawBtn.textContent = "抽牌中...";
  cardImg.style.transform = "rotate(360deg)";
  cardImg.style.opacity = 1; // 重置透明度

  // 3. 延迟模拟抽牌过程（800ms）
  setTimeout(() => {
    // 随机选牌+随机正逆位
    const randomIndex = Math.floor(Math.random() * tarotCards.length);
    const selectedCard = tarotCards[randomIndex];
    const isUpright = Math.random() > 0.5;

    // 4. 翻牌动画：先淡隐，再显示新牌
    cardImg.style.opacity = 0; // 牌面隐藏
    setTimeout(() => {
      cardImg.src = selectedCard.image; // 切换牌面图片
      cardImg.style.transform = isUpright ? "rotate(0deg)" : "rotate(180deg)"; // 正/逆位
      cardImg.style.opacity = 1; // 牌面显示
    }, 200);

    // 5. 更新牌名和释义
    cardName.textContent = `${selectedCard.name}（${isUpright ? "正位" : "逆位"}）`;
    cardMeaning.textContent = isUpright ? selectedCard.upright : selectedCard.reversed;

    // 6. 恢复按钮状态
    drawBtn.disabled = false;
    drawBtn.textContent = "点击抽牌";
  }, 800);
});