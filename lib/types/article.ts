import * as fs from "node:fs/promises";
import { Dirent } from "node:fs";
import MarkdownIt from "markdown-it-ts";

export class Article {
  constructor(
    file: Dirent,
  ) {
    this.file = file;
  }
  file : Dirent;

  toString(): String{
    return this.file.name;
  }
  
  async render(): Promise<String>{
    const filePath: string = this.file.parentPath+"/"+this.file.name;
    const markdown: string = await fs.readFile( filePath, "utf8");
    return MarkdownIt().render(markdown);
  }
}
