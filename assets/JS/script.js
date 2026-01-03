const summaries = [];

async function main() {
    const chaptersRaw = await fetch('https://vedicscriptures.github.io/chapters')
    const chaptersJSON = await chaptersRaw.json();
    const chaptersHolder = document.getElementById("chapters");
    if (chaptersHolder)
        for (const chapter in chaptersJSON){
            chaptersHolder.innerHTML += `
                <div class="col-sm-6 mb-3 p-2" onclick="openChapter(${chapter}, ${chaptersJSON[chapter].verses_count})">
                    <div class="card" id="chaptercard">
                        <div class="card-body rounded-3 border border-danger shadow">
                            <h6 class="card-title text-danger-emphasis pb-3">Chapter ${chaptersJSON[chapter].chapter_number}</h6>
                            <h5 class="card-subtitle mb-2 text-body-secondary">${chaptersJSON[chapter].transliteration}</h5>
                            <p class="card-text text-body-dark">${chaptersJSON[chapter].summary.en}</p>
                            <span id="versecount">
                                <i class="bi bi-list-ul"></i>
                                <span class="ps-2">${chaptersJSON[chapter].verses_count}</span>
                            </span>
                        </div>
                    </div>
                </div>
            `;
            summaries.push(chaptersJSON[chapter].summary.en);
        }

        return chaptersJSON;

    // slok
}

async function openChapter(n){
    sessionStorage.setItem("chaptertarget", n.toString());
    location.href = "viewchapter.html";
}

async function viewChapter(){
    // Storage
    const chaptertarget = sessionStorage.getItem("chaptertarget");

    // Elements
    
    const chapters = await main();
    const pageTitle = document.getElementById("pagetitle");
    const title = document.getElementById("title");
    const subtitle = document.getElementById("subtitle");
    const summary = document.getElementById("summary");

    const verses = document.getElementById("verses");
    pageTitle.innerHTML = `Chapter ${Number(chaptertarget) + 1}: ${chapters[chaptertarget].transliteration}`;
    title.innerHTML = pageTitle.innerHTML;
    subtitle.innerHTML += ` * ${chapters[chaptertarget].verses_count} verses`;

    summary.innerHTML = chapters[chaptertarget].summary.en;

    for (let i = 1; i <= chapters[chaptertarget].verses_count; ++i){
        const chapterRaw = await fetch(`https://vedicscriptures.github.io/slok/${Number(chaptertarget) + 1}/${i}/`);
        const chapterJSON = await chapterRaw.json();
        const details = chapterJSON.siva.et;
        verses.innerHTML += `
                    <div class="pb-3">
                        <button type="button" class="list-group-item list-group-item-action row justify-content-around align-items-center border border-danger">
                            <sup class="text-danger">Verse ${i}</sup>
                            <p class="text-dark">${details}</p>
                        </button>
                    </div>`
    }


}