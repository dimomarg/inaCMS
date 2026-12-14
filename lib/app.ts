#!/usr/bin/env node

import * as fs from "node:fs/promises";

import { Arguments } from "./types/arguments.ts";
import { SiteConfig } from "./types/site_config.ts";
import { Category } from "./types/category.ts";
import type { PathLike } from "node:fs";

async function main(): Promise<void> {
  const launchArgs: Arguments = Arguments.parseArgs(process.argv.slice(2));
  const siteConfigJson: string = await fs.readFile(
    launchArgs.homeDirectory + "/config.json",
    "utf-8",
  );
  const siteConfig: SiteConfig = SiteConfig.fromJson(siteConfigJson);
  const result: Category = await Category.fromRootDirectory(
    launchArgs.homeDirectory,
  );
  await result.exportStaticSite("./test");
}

await main();
