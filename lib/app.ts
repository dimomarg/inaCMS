#!/usr/bin/env node

import * as fs from "node:fs/promises";
import type { PathLike } from "node:fs";

import { Arguments } from "./types/arguments.ts";
import { SiteConfig } from "./types/site_config.ts";
import { Article } from "./types/article.ts";
import { ArticleConfig } from "./types/article_config.ts";
import { Category } from "./types/category.ts";

async function parseArticles(homeDirectory: PathLike): Promise<Article[]> {
  const lsResult: string[] = await fs.readdir(homeDirectory, {
    recursive: true,
  });

  const mdFiles: string[] = lsResult.filter((filename) => {
    if (filename.endsWith(".md")) {
      return true;
    }
  });

  const jsonFiles: string[] = lsResult.filter((filename) => {
    if (filename.endsWith(".json")) {
      return true;
    }
  });

  const result: Promise<Article>[] = mdFiles.map<Promise<Article>>(async (element) => {
    const jsonPair : string = element.replace(".md", ".json");
    const contents : string = await fs.readFile(homeDirectory+element.toString(), "utf-8");
    var config: ArticleConfig;
    
    if (jsonFiles.includes(jsonPair)){
      config = JSON.parse(jsonPair);
    } else{
      config = new ArticleConfig();
    }

    return new Article(contents, config, Category.fromFilePath(element));
  });

  return Promise.all(result);
}

async function main(): Promise<void> {
  const launchArgs: Arguments = Arguments.parseArgs(process.argv.slice(2));
  const siteConfigJson: string = await fs.readFile(
    launchArgs.homeDirectory + "/config.json",
    "utf-8",
  );
  const siteConfig: SiteConfig = SiteConfig.fromJson(siteConfigJson);
  console.log((await parseArticles(launchArgs.homeDirectory)).toString());
}

await main();
