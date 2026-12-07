#!/usr/bin/env node

import * as fs from "node:fs/promises";
import { Arguments } from "./types/arguments.ts";
import { SiteConfig } from "./types/site_config.ts";
import MarkdownIt from "markdown-it-ts";

async function main(): Promise<void> {
  const launchArgs: Arguments = Arguments.parseArgs(process.argv.slice(2));
  const siteConfigJson: string = await fs.readFile(
    launchArgs.homeDirectory + "/config.json",
    "utf-8",
  );
  const siteConfig: SiteConfig = SiteConfig.fromJson(siteConfigJson);
  console.log(siteConfig);

  const directory = (
    await fs.readdir(launchArgs.homeDirectory, { recursive: true })
  ).filter((value) => {
    if (value.includes(".md") || value.includes(".json")) {
      return true;
    }
  });
  console.log(directory);
}

await main();
