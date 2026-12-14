import * as fs from "node:fs/promises";
import type { Dirent, PathLike } from "node:fs";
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
    return this.file.name.replace(/\.[a-z0-9]+$/i, "");
  }
  
  async render(): Promise<string>{
    const filePath: string = this.file.parentPath+"/"+this.file.name;
    const markdown: string = await fs.readFile( filePath, "utf8");
    return MarkdownIt().render(markdown);
  }

  async toFileList(): Promise<Map<PathLike, string>>{
    const  result: Map<PathLike,string> = new Map<PathLike, string>();
    const renderedArticle: string = await this.render();
    result.set(this.getName()+ ".html", renderedArticle);
    return result; 
  }
}
