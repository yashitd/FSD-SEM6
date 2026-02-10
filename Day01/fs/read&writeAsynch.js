import fs from "fs/promises";

const path = "./data.txt";

const writeFile = async (data) => {
  await fs.writeFile(path, data);
};

const readFile = async () => {
  return await fs.readFile(path, "utf-8");
};

const appendFile = async (data) => {
  await fs.appendFile(path, data);
};

export { writeFile, readFile, appendFile };
