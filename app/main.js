import { open } from "fs/promises";
import { HEADER_SIZE, PAGE_HEADER_SIZE, PAGE_SIZE } from "./constants.js";

const databaseFilePath = process.argv[2];
const command = process.argv[3];

if (command === ".dbinfo" || command === ".tables") {
  const databaseFileHandler = await open(databaseFilePath, "r");

  const { buffer } = await databaseFileHandler.read({
    length: HEADER_SIZE + PAGE_SIZE,
    position: 0,
    buffer: Buffer.alloc(HEADER_SIZE + PAGE_SIZE),
  });

  const pageSize = buffer.readUInt16BE(16);
  console.log(`Database page size:${pageSize}`);
  const numberOfTables = buffer.readUInt16BE(100 + 3);
  console.log(`Number of tables:${numberOfTables}`);
  const numberOfCells = buffer.readUInt16BE(100 + 1);
  console.log(`Number of cells:${numberOfCells}`);
} else {
  throw `Unknown command ${command}`;
}
