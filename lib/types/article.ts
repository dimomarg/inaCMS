import { ArticleConfig } from "./article_config.ts";
import { Category } from "./category.ts";
export class Article {
  constructor(text: string, config: ArticleConfig, category: Category | undefined) {
    this.text = text;
    this.config = ArticleConfig;
    this.category = category;
  }

  text: string;
  config: ArticleConfig;
  category: Category | undefined;

  toString(): string{
    const result : string = "\n" + this.config.toString() + "\n" + this.text + "\n\n";
    if (this.category === undefined){
        return "uncategorized" + result;
    }
    return this.category.toString() + result;
  }
}