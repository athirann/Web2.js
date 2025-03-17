
export async function searchDiscogs(query, recherchetype) {
    const clé = "sPVQOLTUrXqgLRRLjABy"; 
    const clépassecrete = "SEvKLkaIiSpNomhZNdiOxyVlBGEwOJRA";
    const réponses = await fetch(`https://api.discogs.com/database/search?q=${query}&per_page=500&type=${recherchetype}&key=${clé}&secret=${clépassecrete}`);
    return réponses.json(); 
   
}



export async function masterdiscogs(master_id) {    
    const réponses = await fetch(`https://api.discogs.com/masters/${master_id}`);
    return réponses.json(); 
   
}

export async function artistDiscogs(artists_id) {    
    const réponses = await fetch(`https://api.discogs.com/artists/${artists_id}`);
    return réponses.json(); 
   
}

window.searchDiscogs = searchDiscogs;
window.masterdiscogs = masterdiscogs;
window.artistDiscogs = artistDiscogs;

//https://api.discogs.com/database/search?release_title=${query}&per_page=10&type=${recherchetype}&key=sPVQOLTUrXqgLRRLjABy&secret=SEvKLkaIiSpNomhZNdiOxyVlBGEwOJRA


