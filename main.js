import { searchDiscogs } from "../api/discogs";



riot.compile().then(() => {
    riot.mount("app",{searchDiscogs});
});
