

riot.compile().then(() => {

    route("/", () => {
        riot.unmount("release");
        riot.mount("app");

    })


   route("/release", async () =>  {
      riot.unmount("app");
      riot.mount("release");      
      });   
    
    route.start(true);




    
});
