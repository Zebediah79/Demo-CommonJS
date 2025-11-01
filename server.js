// here we import the app object we created in app.js
// and we get it to start listening for requests on a specified port
// NOT ES6 modules like we've seen in class, these are
// CommonJS modules - uses require() instead of import and
// module.export instead of export and import defaults.
const app = require("./app");
const db = require("./data/client");
const PORT = process.env.PORT || 3000;

async function init() {
  await db.connect();

  app.listen(PORT, () => {
    console.log(`Server is alive on port ${PORT}`);
  });
}
init();
