import type { Dirent, PathLike } from "node:fs";
import { Article } from "./article.ts";

export class Category {
  constructor(name: string, subcategories: Category[], articles: Article[]) {
    this.name = name;
    this.subcategories = subcategories;
    this.articles = articles;
  }

  static fromFilePath(
    path: Dirent,
    parentPathSegment: string,
  ): Category {
    const relativePath: string[] = path.parentPath
      .toString()
      .slice(parentPathSegment.length)
      .split("/")
      .filter((element) => element !== "");

    const result : Category = new Category("", [], []);
    var bottomSubcategory : Category = result;

    relativePath.forEach(element => {
        bottomSubcategory.subcategories = [new Category(element, [], [])];
        bottomSubcategory = bottomSubcategory.subcategories[0];
    });

    bottomSubcategory.articles = [new Article(path)];
    bottomSubcategory.articles[0].render().then(value => {console.log(value);});

    return result;
  }

  subcategory(name: string): Category | undefined {
    return this.subcategories.find((value) => value.name === name);
  }

  merge(other: Category) {
    if (this.name != other.name) {
      return false;
    }
    this.articles = this.articles.concat(other.articles);

    other.subcategories.forEach((otherSubcat) => {
      const commonSubcategory: Category | undefined = this.subcategory(
        otherSubcat.name,
      );
      if (commonSubcategory !== undefined) {
        commonSubcategory.merge(otherSubcat);
      } else {
        this.subcategories.push(otherSubcat);
      }
    });
  }

  name: string;
  subcategories: Category[];
  articles: Article[];

  toString(): string {
    const name :string = this.name != "" ? this.name : "ROOT";
    return "{" + name + ": "+this.articles +""+this.subcategories + "}";
  }
}
