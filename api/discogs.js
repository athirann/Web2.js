
export async function searchDiscogs(query, recherchetype) {
    const clé = "sPVQOLTUrXqgLRRLjABy"; 
    const clépassecrete = "SEvKLkaIiSpNomhZNdiOxyVlBGEwOJRA";
    const réponses = await fetch(`https://api.discogs.com/database/search?q=${query}&type=${recherchetype}&key=${clé}&secret=${clépassecrete}`);
    return réponses.json(); 
   
}

export async function masterdiscogs(master_id) {    
    const réponses = await fetch(`https://api.discogs.com/masters/${master_id}"`);
    return réponses.json(); 
   
}

window.searchDiscogs = searchDiscogs;
window.master_id = masterdiscogs;