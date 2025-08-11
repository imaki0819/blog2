document.addEventListener('DOMContentLoaded', () => {
    // 要素を取得
    const analyzeBtn = document.getElementById('analyze-btn');
    const generateOutlineBtn = document.getElementById('generate-outline-btn');
    const generateArticleBtn = document.getElementById('generate-article-btn');

    const loader = document.getElementById('loader');
    const outlineSection = document.getElementById('outline-section');
    const articleSection = document.getElementById('article-section');
    const finalArticleSection = document.getElementById('final-article-section');
    
    const topicTagsContainer = document.getElementById('topic-tags');
    const outlineOutput = document.getElementById('outline-output');
    const articleOutput = document.getElementById('article-output');

    // --- ダミーデータ ---
    const dummyTopics = ["料金", "比較", "初心者", "社会人", "メリット・デメリット", "選び方", "注意点"];
    const dummyOutline = `
■ タイトル案: 【2025年版】現役エンジニアが選ぶ！本当におすすめのプログラミングスクール5選

■ 導入
プログラミングを学びたいけれど、どのスクールを選べばいいか分からない方へ。この記事では、失敗しないスクールの選び方を徹底解説します。

■ H2: プログラミングスクール選びで失敗しないための3つのポイント
    - H3: 1. 学習目的を明確にする（転職、副業、スキルアップ）
    - H3: 2. サポート体制を確認する
    - H3: 3. 料金と受講形式を比較する

■ H2: おすすめプログラミングスクール5社の比較表

■ H2: 【目的別】おすすめプログラミングスクール紹介
    - H3: 転職支援が手厚いスクール
    - H3: 未経験・初心者向けのスクール

■ まとめ
自分に合ったスクールを選び、エンジニアへの第一歩を踏み出しましょう。
    `;
    const dummyArticle = `
プログラミングを学びたいけれど、どのスクールを選べばいいか分からない…。そんな悩みを抱えていませんか？現代では数多くのプログラミングスクールが存在し、それぞれに特色があるため、自分に最適な場所を見つけるのは至難の業です。この記事では、現役エンジニアである私が、数あるスクールの中から本当に価値のあるスクールを厳選し、失敗しない選び方のポイントを徹底的に解説します。

## プログラミングスクール選びで失敗しないための3つのポイント

まず最初に、スクール選びで絶対に押さえておくべき3つの重要なポイントを紹介します。これを意識するだけで、あなたに合わないスクールを選んでしまうリスクを大幅に減らすことができます。

### 1. 学習目的を明確にする（転職、副業、スキルアップ）
なぜプログラミングを学びたいのか？この目的が曖昧なままだと、最適なカリキュラムを選ぶことができません。「IT業界にエンジニアとして転職したい」「現在の仕事に活かすスキルを身につけたい」「フリーランスとして副業で稼ぎたい」など、あなたのゴールを具体的にしましょう。

（...以下、記事本文が続きます。）
    `;

    // --- イベントリスナー ---

    // ステップ1: 分析開始ボタン
    analyzeBtn.addEventListener('click', () => {
        loader.classList.remove('hidden');
        outlineSection.classList.add('hidden');
        articleSection.classList.add('hidden');
        finalArticleSection.classList.add('hidden');
        
        setTimeout(() => {
            loader.classList.add('hidden');
            topicTagsContainer.innerHTML = ''; // 中身をリセット
            dummyTopics.forEach(topic => {
                const tag = document.createElement('span');
                tag.className = 'tag';
                tag.textContent = topic;
                topicTagsContainer.appendChild(tag);
            });
            outlineSection.classList.remove('hidden');
        }, 2000); // 2秒後に実行
    });

    // ステップ2: 構成案作成ボタン
    generateOutlineBtn.addEventListener('click', () => {
        loader.classList.remove('hidden');
        articleSection.classList.add('hidden');
        finalArticleSection.classList.add('hidden');

        setTimeout(() => {
            loader.classList.add('hidden');
            outlineOutput.value = dummyOutline.trim();
            articleSection.classList.remove('hidden');
        }, 1500); // 1.5秒後に実行
    });
    
    // ステップ3: 記事生成ボタン
    generateArticleBtn.addEventListener('click', () => {
        loader.classList.remove('hidden');
        finalArticleSection.classList.add('hidden');

        setTimeout(() => {
            loader.classList.add('hidden');
            articleOutput.textContent = dummyArticle.trim();
            finalArticleSection.classList.remove('hidden');
        }, 3000); // 3秒後に実行
    });
});