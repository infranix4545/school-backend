const fs = require("fs");

const create_folder = async (name, func) => {
  await fs.mkdir(name, { recursive: true }, (err) => {
    if (err) {
      if (err.code == "EEXIST") {
        console.error(`The folder '${name}' already exists.`);
        if (func) {
          func();
        }
      } else {
        console.error("Error creating folder:", err);
      }
    } else {
      console.log(`Folder '${name}' created successfully.`);
      if (func) {
        func();
      }
    }
  });
};

module.exports = { create_folder };
