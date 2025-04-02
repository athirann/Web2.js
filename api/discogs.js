

export async function searchDiscogs(query, recherchetype, page=1) {
    const clé = "sPVQOLTUrXqgLRRLjABy"; 
    const clépassecrete = "SEvKLkaIiSpNomhZNdiOxyVlBGEwOJRA";

    let typeParam = "";
    if (recherchetype === "artists") {
        typeParam = "artist";
    } else if (recherchetype === "release") {
        typeParam = "release";
    }
    else if (recherchetype === "master") {
        typeParam = "master";
    }

    const réponses = await fetch(`https://api.discogs.com/database/search?q=${query}&per_page=20&type=${typeParam}&key=${clé}&secret=${clépassecrete}&page=${page}`);
    return réponses.json(); 
}

export async function releasesdiscogs(releases_id) {    
    const réponses = await fetch(`https://api.discogs.com/releases/${releases_id}`);
    return réponses.json(); 
   
}

export async function masterdiscogs(master_id) {    
    const réponses = await fetch(`https://api.discogs.com/masters/${master_id}`);
    return réponses.json(); 
   
}

export async function artistDiscogs(artists_id) {    
    const réponses = await fetch(`https://api.discogs.com/artists/${artists_id}`);
    const risponse = await fetch(`https://api.discogs.com/artists/${artists_id}/releases`);

    const dataRéponses = await réponses.json();
    const dataRisponse = await risponse.json();

    const ensemble = {
        artist: dataRéponses,
        releases: dataRisponse 
    };
    return ensemble; 
}



window.searchDiscogs = searchDiscogs;
window.releasesdiscogs = releasesdiscogs;
window.masterdiscogs = masterdiscogs;
window.artistDiscogs = artistDiscogs;


//https://api.discogs.com/database/search?release_title=${query}&per_page=10&type=${recherchetype}&key=sPVQOLTUrXqgLRRLjABy&secret=SEvKLkaIiSpNomhZNdiOxyVlBGEwOJRA


