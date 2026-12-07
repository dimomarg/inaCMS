import { ArticleConfig } from "./article_config.ts";

export class Article {
  constructor(text: string, config: ArticleConfig) {
    this.text = text;
    this.config = ArticleConfig;
  }

  text: string;
  config: ArticleConfig;
}
