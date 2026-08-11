import { type QuartzComponent } from "@quartz-community/types"
import * as fs from "fs"
import * as path from "path"

// Define the shape of our options interface
interface Options {
  /** The path to your JSON sorting configuration file relative to the root directory */
  jsonPath: string
}
const defaultOptions: Options = {
  jsonPath: "./explorer-order.json",
}

// Define the shape of your JSON records: { "slug-name": index }
interface OrderMap {
  [slug: string]: number
}

export function ExplorerOrderer(userOpts: Options) {
  const opts = { ...defaultOptions, ...userOpts }
  // 1. Load and parse the JSON file synchronously during the initialization
  const absolutePath = path.resolve(process.cwd(), opts.jsonPath)
  let orderMap: OrderMap = {}

  try {
    if (fs.existsSync(absolutePath)) {
      const fileContent = fs.readFileSync(absolutePath, "utf-8")
      orderMap = JSON.parse(fileContent)
    } else {
      console.warn(`[explorer-orderer] Warning: Configuration file not found at ${absolutePath}`)
    }
  } catch (error) {
    console.error(`[explorer-orderer] Error parsing JSON configuration:`, error)
  }

  // 2. Return an object that exposes a sortFn matching Quartz Explorer requirements
  return {
    name: "ExplorerOrderer",
    /**
     * Custom sorting function for Explorer elements
     * Quartz nodes are structured with metadata (e.g., node.file, node.name)
     */
    sortFn: (a: any, b: any) => {
      // Resolve slugs. Folders use node.name; Files generally use node.file.slug
      const slugA = a.file?.slug ?? a.name ?? ""
      const slugB = b.file?.slug ?? b.name ?? ""
      console.log("slugB is ",slugB);
      console.log("slugB is ",slugB);
      const orderA = orderMap[slugA]
      const orderB = orderMap[slugB]

      // If both elements have an assigned explicit order, sort numerically
      if (orderA !== undefined && orderB !== undefined) {
        return orderA - orderB
      }

      // If only one item has an explicit order, prioritize it over unordered items
      if (orderA !== undefined) return -1
      if (orderB !== undefined) return 1

      // Fallback: Default Quartz sorting (folders first, then alphabetical)
      if ((a.file && b.file) || (!a.file && !b.file)) {
        return a.name.localeCompare(b.name, undefined, {
          numeric: true,
          sensitivity: "base",
        })
      }
      return a.file ? 1 : -1
    }
  }
}