// ==========================================
// 質問データ設定 (全15問)
// score: ふニャオス度加算点
// tags: 獲得する属性タグ
// ==========================================
const questions = [
    {
        text: "Q1. 우선 기본부터, 평소에 플레이하는 스타일은?",
        options: [
            { text: "마이크를 켜고 말한다", score: 0, tags: ["voice"] },
            { text: "묵언으로 펜 혹은 제스쳐를 사용한다", score: 4, tags: ["mute", "cute_move"] },
            { text: "보이스 체인저를 사용해서 말한다", score: 3, tags: ["voice", "babiniku"] },
            { text: "잘때가 많다", score: 5, tags: ["sleep"] }
        ]
    },
    {
        text: "Q2. 메인 아바타의 키는 어느정도?",
        options: [
            { text: "150cm 이상 (큰 키, 현실적인 타입)", score: 0, tags: ["cool"] },
            { text: "130cm 정도 (약간 작은 소녀/소년)", score: 2, tags: ["normal"] },
            { text: "90-110cm (VRChat 평균 사이즈)", score: 5, tags: ["standard_cute"] },
            { text: "70cm 이하 (로리, 마스코트, 인외)", score: 8, tags: ["small", "mascot"] }
        ]
    },
    {
        text: "Q3. 풀트래킹은 쓰고있어?",
        options: [
            { text: "가지고 있지 않음 / 3점 트래킹 (트래커 없음) / 데스크톱", score: 0 },
            { text: "가지고 있지만 보통 일어서있다", score: 2 },
            { text: "M자로 앉거나 잘때만 쓴다", score: 7, tags: ["fbt_cute"] },
            { text: "댄스나 퍼포먼스에 사용한다", score: 1, tags: ["active"] }
        ]
    },
    {
        text: "Q4. 거울 앞에서 하는 행동은?",
        options: [
            { text: "자신의 아바타를 보고 포즈를 취한다", score: 6, tags: ["narcissist"] },
            { text: "뒷사람과 대화한다", score: 1 },
            { text: "끄트머리에 앉아 멍때린다", score: 4, tags: ["passive"] },
            { text: "거울을 끄고 상대를 본다", score: 0, tags: ["hardcore"] }
        ]
    },
    {
        text: "Q5. 친구가 당신의 머리를 쓰다듬었을때 반응은?",
        options: [
            { text: "거부한다", score: 3, tags: ["tsundere_check"] },
            { text: "가만히 받는다", score: 6, tags: ["accept"] },
            { text: "스스로 다가가서 더 해달라고 한다", score: 10, tags: ["addict"] },
            { text: "역으로 쓰다듬는다", score: 0, tags: ["dom"] }
        ]
    },
    {
        text: "Q6. 술을 마셨을때 변화는? (브음주 기준)",
        options: [
            { text: "마시지 않는다 / 변화가 없다", score: 0 },
            { text: "목소리가 커진다", score: -2, tags: ["orora"] },
            { text: "그대로 잠든다", score: 5, tags: ["sleep_gap"] },
            { text: "귀여움 받고싶어진다", score: 10, tags: ["drunk_cute"] }
        ]
    },
    {
        text: "Q7. 브감각 있어?",
        options: [
            { text: "감각은 없다", score: 0 },
            { text: "쓰다듬 받으면 기분이 좋아진다", score: 4 },
            { text: "간지럼이나 온도를 느낀다", score: 8, tags: ["sensitive"] },
            { text: "통각까지 느낀다", score: 6, tags: ["masochist"] }
        ]
    },
    {
        text: "Q8. 퍼블릭 월드에서 처음 만나는 사람에게 하는 반응은?",
        options: [
            { text: "먼저 말을 건넨다", score: 0, tags: ["extrovert"] },
            { text: "말을 걸면 대화한다", score: 3 },
            { text: "친구 뒤에 숨는다", score: 7, tags: ["shy"] },
            { text: "말 없이 아바타로 시선을 끈다", score: 6, tags: ["attention"] }
        ]
    },
    {
        text: "Q9. \"귀엽다\"고 들으면 어떤 반응?",
        options: [
            { text: "\"귀엽지 않아\"라고 바로 부정한다", score: 5, tags: ["tsundere_trigger"] },
            { text: "인정하고 기뻐한다", score: 3, tags: ["pure"] },
            { text: "\"....../// (말 없이 얼굴을 붉힌다)\"", score: 8, tags: ["blush"] },
            { text: "\"난 귀여운게 아니라 멋진거야!\"", score: 4, tags: ["denial"] }
        ]
    },
    {
        text: "Q10. 좋아하는 \"거리감\"은?",
        options: [
            { text: "부딪치지 않을 정도로 거리를 둔다", score: 0 },
            { text: "옆에 나란히 앉는다", score: 3 },
            { text: "무릎베개 혹은 백허그", score: 8, tags: ["skinship"] },
            { text: "아바타가 파묻힐 정도로 가까이 있고싶다", score: 10, tags: ["fusion"] }
        ]
    },
    {
        text: "Q11. 과몰입에 대한 스탠스",
        options: [
            { text: "관심 없다 / 솔로가 좋다", score: 0 },
            { text: "좋은 사람이 있으면 좋겠다", score: 3 },
            { text: "항상 모집중 / 응석부리고 싶다", score: 9, tags: ["want_love"] },
            { text: "이미 있다", score: 6, tags: ["has_sugar"] }
        ]
    },
    {
        text: "Q12. 질투가 많은편?",
        options: [
            { text: "전혀 없다", score: 0 },
            { text: "약간 답답한 정도", score: 3 },
            { text: "좋아하는 사람이 다른 사람한테 귀여움 받는건 싫어", score: 7, tags: ["heavy"] },
            { text: "독점욕의 덩어리", score: 10, tags: ["yandere"] }
        ]
    },
    {
        text: "Q13. 자신을 부르는 방법은? (일본어 1인칭) * 한국어 미대응 문제, 문제 변경 전까지 적당히 골라주세오..",
        options: [
            { text: "오레/보쿠", score: 0 },
            { text: "와타시", score: 2 },
            { text: "나/자신", score: 3 },
            { text: "3인칭/늙은것처럼 말한다", score: 6, tags: ["rp"] }
        ]
    },
    {
        text: "Q14. 누군가한테 \"오구오구\" 하는거 좋아해?",
        options: [
            { text: "엄청 좋다. 쓰다듬는쪽이다.", score: -5, tags: ["top"] },
            { text: "가끔은 해주는것도 좋다.", score: 2 },
            { text: "아니다. 당하는쪽이 좋다.", score: 7, tags: ["bottom"] },
            { text: "서로 쓰다듬는게 좋다.", score: 5, tags: ["switch"] }
        ]
    },
    {
        text: "Q15. 마지막으로, 영혼의 성별은?",
        options: [
            { text: "남자다!! (단호)", score: 0 },
            { text: "최근 자신감이 없어지기 시작했다", score: 6, tags: ["confused"] },
            { text: "귀여우면 뭐든지 좋다", score: 4, tags: ["free"] },
            { text: "이미 미소녀다", score: 8, tags: ["girl"] }
        ]
    }
];

// ==========================================
// ロジック部分
// ==========================================
let currentQuestionIndex = 0;
let totalScore = 0;
let collectedTags = new Set();
const MAX_SCORE = 110; // 概算の満点

// 診断開始
function startQuiz() {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    showQuestion();
}

// 質問表示
function showQuestion() {
    const question = questions[currentQuestionIndex];
    
    // 表示更新
    document.getElementById('q-count').innerText = 
        `${String(currentQuestionIndex + 1).padStart(2, '0')} / ${questions.length}`;
    document.getElementById('question-text').innerText = question.text;
    
    // プログレスバー
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    document.getElementById('progress').style.width = `${progress}%`;

    // ボタン生成
    const container = document.getElementById('options-container');
    container.innerHTML = '';

    question.options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-option';
        btn.innerText = option.text;
        
        // iOS対応クリックイベント
        btn.addEventListener('click', function() {
            this.disabled = true; // 連打防止
            handleAnswer(option);
        });
        
        container.appendChild(btn);
    });
}

// 回答処理
function handleAnswer(option) {
    totalScore += option.score;
    if (option.tags) {
        option.tags.forEach(tag => collectedTags.add(tag));
    }

    // 少し待って次へ
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 250);
}

// 結果判定
function showResult() {
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');

    // スコア計算 (0-100%)
    let percentage = Math.round((totalScore / MAX_SCORE) * 100);
    // 補正（マイナスや100オーバー防止）
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;

    let type = "";
    let text = "";

    // --- 称号判定ロジック ---
    
    // 特殊条件優先
    if (collectedTags.has("tsundere_trigger") && collectedTags.has("tsundere_check") && percentage > 40) {
        type = "教科書通りのツンデレ";
        text = "「べ、別にあんたのためじゃないんだからね！」\n否定すればするほど周りはニヤニヤしています。内心では撫でられるのを待っているのがバレバレです。";
    }
    else if (collectedTags.has("babiniku") && percentage > 60) {
        type = "魂まで美少女";
        text = "声も見た目も完璧な美少女。中身のおじさん？そんなものは最初からいなかったのです。VRChatが生んだ完全生命体です。";
    }
    else if (collectedTags.has("yandere") && percentage > 70) {
        type = "メンヘラ・ヤンデレ予備軍";
        text = "愛が重い。非常に重い。一度懐くと離れない粘着質タイプ。パートナーへの独占欲が強く、周りを威嚇するチワワのような可愛さと怖さがあります。";
    }
    // スコアベース判定
    else if (percentage <= 15) {
        type = "絶対的捕食者（オス）";
        text = "あなたはふニャオスではありません。むしろふニャオス達を侍らせる「王」の素質があります。揺るがない自我と威厳を持っています。";
    }
    else if (percentage <= 35) {
        type = "一般VRChatter";
        text = "健全です。アバターに合わせて振る舞うことはあっても、魂までは侵食されていません。TPOをわきまえた大人の対応ができます。";
    }
    else if (percentage <= 55) {
        type = "隠れふニャオス";
        text = "普段はキリッとしていますが、気を抜くと「ふにゃ」っとした部分が出ます。特にお酒が入ったり、眠い時は防御力がゼロになります。";
    }
    else if (percentage <= 75) {
        type = "사랑받는 마스코트";
        text = "주변에 있는것으로 치유받는 존재. 쓰다듬 받는것을 싫어하지 않고, 오히려 좋아하고 있습니다. 모두의 에완동물에 가까운것 같습니다.";
    }
    else {
        type = "심연으로 암컷타락";
        text = "이미 늦었습니다. 사고회로가 이미 \"귀여운것\"에 최적화되었습니다. 수컷으로의 자아는 이미 전자의 바다에 녹아버렸습니다. 다음 생을 기대해주세요.";
    }

    // DOM反映
    document.getElementById('result-type').innerText = `【${type}】`;
    document.getElementById('result-score').innerText = `${percentage}%`;
    document.getElementById('result-text').innerText = text;

    // タグ表示
    const tagsContainer = document.getElementById('result-tags');
    const paramList = document.getElementById('result-params');
    
    // タグ辞書
    const tagMap = {
        "voice": "보이스 사용", "mute": "묵언", "babiniku": "버미육",
        "small": "작은 키", "fbt_cute": "풀트", "drunk_cute": "취하면 귀여워짐",
        "sensitive": "고감도", "shy": "낯가림", "tsundere_trigger": "츤데레",
        "yandere": "독점욕", "want_love": "신경써줘", "top": "공격", "bottom": "수비"
    };

    // タグ生成
    collectedTags.forEach(tag => {
        if(tagMap[tag]) {
            const span = document.createElement('span');
            span.className = 'tag';
            span.innerText = "#" + tagMap[tag];
            tagsContainer.appendChild(span);
        }
    });

    // 簡易パラメータ表示
    let paramsHTML = "";
    if (collectedTags.has("top")) paramsHTML += "<li>⚔️ 공격성 : 높음</li>";
    if (collectedTags.has("bottom") || collectedTags.has("addict")) paramsHTML += "<li>🛡️ 방어력 : 낮음</li>";
    if (collectedTags.has("narcissist")) paramsHTML += "<li>🪞 자기애 : 높음</li>";
    if (collectedTags.has("sensitive")) paramsHTML += "<li>💗 감도 : 높음/li>";
    paramList.innerHTML = paramsHTML;

    // シェア用保存
    window.resultData = { percentage, type };
}

function shareTwitter() {
    const { percentage, type } = window.resultData;
    const url = window.location.href;
    const text = `全15問のVRChat診断完了！\n私のふニャオス度は【${percentage}%】\n判定：${type}\n\n#VRChatふニャオス診断`;
    
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, '_blank');
}