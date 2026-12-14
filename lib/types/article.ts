import * as fs from "node:fs/promises";
import type { Dirent } from "node:fs";
import * as path from "node:path";
import MarkdownIt from "markdown-it-ts";

export class Article {
  constructor(
    file: Dirent,
  ) {
    this.file = file;
  }
  file : Dirent;

  toString(): string{
    return this.file.name;
  }

  getName(): string{
    return path.parse(this.file.name).name;
  }

  getSourcePath(): string{
    return path.join(this.file.parentPath, this.file.name);
  }

  async render(): Promise<string>{
    const markdown: string = await fs.readFile(this.getSourcePath(), "utf8");
    return MarkdownIt().render(markdown);
  }

  async toFileList(): Promise<Map<string, string>>{
    const  result: Map<string,string> = new Map<string, string>();
    const renderedArticle: string = await this.render();
    result.set(this.getName()+ ".html", renderedArticle);
    return result; 
  }
}
