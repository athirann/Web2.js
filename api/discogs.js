
export async function searchDiscogs(query, recherchetype) {
    const clé = "sPVQOLTUrXqgLRRLjABy"; 
    const clépassecrete = "SEvKLkaIiSpNomhZNdiOxyVlBGEwOJRA";
    const réponses = await fetch(`https://api.discogs.com/database/search?q=${query}&type=${recherchetype}&key=${clé}&secret=${clépassecrete}`);
    return réponses.json(); 
   
}
