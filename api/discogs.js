

export async function searchDiscogs(query, recherchetype, page=1) {
    const cle = "sPVQOLTUrXqgLRRLjABy"; 
    const clepassecrete = "SEvKLkaIiSpNomhZNdiOxyVlBGEwOJRA";

    const reponses = await fetch(`https://api.discogs.com/database/search?q=${query}&per_page=20&type=${recherchetype}&key=${cle}&secret=${clepassecrete}&page=${page}`);
    return reponses.json(); 
}

export async function releasesdiscogs(releases_id) {    
    const reponses = await fetch(`https://api.discogs.com/releases/${releases_id}`);
    return reponses.json(); 
   
}

export async function masterdiscogs(master_id) {    
    const reponses = await fetch(`https://api.discogs.com/masters/${master_id}`);
    return reponses.json(); 
   
}

export async function artistDiscogs(artists_id) {    
    const reponses = await fetch(`https://api.discogs.com/artists/${artists_id}`);
    const risponse = await fetch(`https://api.discogs.com/artists/${artists_id}/releases`);

    const datareponses = await reponses.json();
    const dataRisponse = await risponse.json();

    const ensemble = {
        artist: datareponses,
        releases: dataRisponse 
    };
    return ensemble; 
}



window.searchDiscogs = searchDiscogs;
window.releasesdiscogs = releasesdiscogs;
window.masterdiscogs = masterdiscogs;
window.artistDiscogs = artistDiscogs;


//https://api.discogs.com/database/search?release_title=${query}&per_page=10&type=${recherchetype}&key=sPVQOLTUrXqgLRRLjABy&secret=SEvKLkaIiSpNomhZNdiOxyVlBGEwOJRA


