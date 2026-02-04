import { join } from "path";
import { readFile, writeFile } from "fs/promises";

const shopPath = join(process.cwd(), "src/data/shopping.json");

export async function getData() {
  const products = await readFile(shopPath, "utf-8");
  return JSON.parse(products);
}

export async function addData(data) {
  await writeFile(shopPath, JSON.stringify(data, null, 2));
}


