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
}