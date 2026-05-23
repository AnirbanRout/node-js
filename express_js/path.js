import path from "path";

export const getPath = (file_path) => {
  return path.resolve("../html" + file_path);
};
