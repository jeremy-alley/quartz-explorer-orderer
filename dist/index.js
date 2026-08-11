import { createRequire } from 'module';
import * as fs from 'fs';
import * as path from 'path';

createRequire(import.meta.url);
var defaultOptions = {
  jsonPath: "./explorer-order.json"
};
function ExplorerOrderer(userOpts) {
  const opts = { ...defaultOptions, ...userOpts };
  const absolutePath = path.resolve(process.cwd(), opts.jsonPath);
  let orderMap = {};
  try {
    if (fs.existsSync(absolutePath)) {
      const fileContent = fs.readFileSync(absolutePath, "utf-8");
      orderMap = JSON.parse(fileContent);
    } else {
      console.warn(`[explorer-orderer] Warning: Configuration file not found at ${absolutePath}`);
    }
  } catch (error) {
    console.error(`[explorer-orderer] Error parsing JSON configuration:`, error);
  }
  return {
    name: "ExplorerOrderer",
    /**
     * Custom sorting function for Explorer elements
     * Quartz nodes are structured with metadata (e.g., node.file, node.name)
     */
    sortFn: (a, b) => {
      const slugA = a.file?.slug ?? a.name ?? "";
      const slugB = b.file?.slug ?? b.name ?? "";
      console.log("slugB is ", slugB);
      console.log("slugB is ", slugB);
      const orderA = orderMap[slugA];
      const orderB = orderMap[slugB];
      if (orderA !== void 0 && orderB !== void 0) {
        return orderA - orderB;
      }
      if (orderA !== void 0) return -1;
      if (orderB !== void 0) return 1;
      if (a.file && b.file || !a.file && !b.file) {
        return a.name.localeCompare(b.name, void 0, {
          numeric: true,
          sensitivity: "base"
        });
      }
      return a.file ? 1 : -1;
    }
  };
}

export { ExplorerOrderer };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map