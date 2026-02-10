import { fileStatus } from "./services.js";

const useFileStatus = async (path) => {
  const stats = await fileStatus(path);
  console.log(`File size: ${stats.size}`);
};

useFileStatus("../day_02");
