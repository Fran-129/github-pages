// 投稿データ。新しい記事を書いたら、この配列の一番上に1つ追加してください。
// url には記事ファイルへのパス（例: "articles/2026-08-03-live2d.html"）か、
// noteやZennなど外部サイトの記事URLをそのまま入れられます。
  const posts = [
    // ↓↓↓ 新しい記事はこの下に追加する（配列の先頭 = サイトの一番上に表示） ↓↓↓
    {
      category: "vtuber",
      label: "Vtuber製作",
      date: "2026.07.28",
      title: "Live2Dモデルにパラメータを追加して表情差分を増やした話",
      excerpt: "既存モデルに「困り眉」と「頬染め」を追加。パラメータ設計でハマったポイントと、OBSでの反映確認までの手順をまとめました。",
      url: "articles/live2d-parameters.html"
    },
    {
      category: "vtuber",
      label: "Vtuber製作",
      date: "2026.06.14",
      title: "配信用トラッキングをゼロから構築した記録",
      excerpt: "顔トラッキングソフトの選定から、カメラ環境の調整、遅延の原因調査まで。初めての配信環境構築で学んだことを整理。",
      url: "articles/streaming-setup.html"
    },
    {
      category: "programming",
      label: "プログラミング",
      date: "2026.07.30",
      title: "JavaScriptの非同期処理、ようやく感覚がつかめてきた",
      excerpt: "Promiseとasync/awaitの違いで何度も混乱していたけれど、「処理の順番を絵に描く」ことで理解が進んだ話。",
      url: "articles/js-async.html"
    },
    {
      category: "programming",
      label: "プログラミング",
      date: "2026.07.05",
      title: "初めての個人開発：学習記録アプリを作ってみた",
      excerpt: "HTML/CSS/JSだけで学習ログを残せるツールを自作。ローカルストレージの扱いと、UIをシンプルに保つ工夫について。",
      url: "articles/first-app.html"
    },
    {
      category: "blog",
      label: "ブログ",
      date: "2026.07.20",
      title: "未経験から学習を継続するために続けている3つの習慣",
      excerpt: "挫折しかけた時期を経て見つけた、無理なく学習を続けるための小さなルール。完璧を目指さないことの大切さ。",
      url: "articles/study-habits.html"
    },
    {
      category: "blog",
      label: "ブログ",
      date: "2026.06.01",
      title: "このブログを始めた理由",
      excerpt: "IT知識ゼロの状態から一歩を踏み出した経緯と、このサイトで何を記録していきたいかについて書きました。",
      url: "articles/why-i-started.html"
    }
  ];

  const grid = document.getElementById("grid");
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");
  const buttons = document.querySelectorAll(".tag-btn");

  function renderCards(){
    grid.innerHTML = "";
    posts.forEach((post, i) => {
      const card = document.createElement("a");
      card.className = "card";
      card.href = post.url || "#";
      card.dataset.cat = post.category;
      card.style.animationDelay = (i * 0.04) + "s";
      card.innerHTML = `
        <div class="card-bar">
          <span class="pip"></span><span class="pip"></span><span class="pip"></span>
          <span class="cat-label">${post.label}</span>
        </div>
        <div class="card-body">
          <div class="card-date">${post.date}</div>
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
          <div class="card-foot">続きを読む →</div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function applyFilter(tag){
    const cards = document.querySelectorAll(".card");
    let visible = 0;
    cards.forEach(card => {
      const match = tag === "all" || card.dataset.cat === tag;
      card.classList.toggle("hidden", !match);
      if(match) visible++;
    });
    resultCount.textContent = visible + "件表示中";
    emptyState.style.display = visible === 0 ? "block" : "none";
  }

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilter(btn.dataset.tag);
    });
  });

  renderCards();
  applyFilter("all");
