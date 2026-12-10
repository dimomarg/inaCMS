#!/usr/bin/env node

import * as fs from "node:fs/promises";
import type { Dirent, PathLike } from "node:fs";

import { Arguments } from "./types/arguments.ts";
import { SiteConfig } from "./types/site_config.ts";
import { Category } from "./types/category.ts";

async function parseRootDirectory(homeDirectory: PathLike): Promise<Category> {
  const mdPaths: Dirent[] = (
    await fs.readdir(homeDirectory, {
      withFileTypes: true,
      recursive: true,
    })
  ).filter((element) => {
    return element.isFile() && element.name.endsWith(".md");
  });
  const rootCategory:Category = new Category("", [], []);
  mdPaths.forEach(element => {
    rootCategory.merge(Category.fromFilePath(element, homeDirectory.toString()));
  });

  return rootCategory;
}

async function main(): Promise<void> {
  const launchArgs: Arguments = Arguments.parseArgs(process.argv.slice(2));
  const siteConfigJson: string = await fs.readFile(
    launchArgs.homeDirectory + "/config.json",
    "utf-8",
  );
  const siteConfig: SiteConfig = SiteConfig.fromJson(siteConfigJson);
  console.log((await parseRootDirectory(launchArgs.homeDirectory)).toString());
}

await main();
