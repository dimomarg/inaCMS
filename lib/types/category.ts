import type { Dirent, PathLike } from "node:fs";
import { Article } from "./article.ts";
import * as fs from "node:fs/promises";
import dirname from "node:path";

export class Category {
  constructor(name: string, subcategories: Category[], articles: Article[]) {
    this.name = name;
    this.subcategories = subcategories;
    this.articles = articles;
  }

  static fromFilePath(path: Dirent, parentPathSegment: string): Category {
    const relativePath: string[] = path.parentPath
      .toString()
      .slice(parentPathSegment.length)
      .split("/")
      .filter((element) => element !== "");

    const result: Category = new Category("", [], []);
    var bottomSubcategory: Category = result;

    relativePath.forEach((element) => {
      bottomSubcategory.subcategories = [new Category(element, [], [])];
      bottomSubcategory = bottomSubcategory.subcategories[0];
    });

    bottomSubcategory.articles = [new Article(path)];

    return result;
  }

  static async fromRootDirectory(homeDirectory: PathLike): Promise<Category> {
    const mdPaths: Dirent[] = (
      await fs.readdir(homeDirectory, {
        withFileTypes: true,
        recursive: true,
      })
    ).filter((element) => {
      return element.isFile() && element.name.endsWith(".md");
    });
    const rootCategory: Category = new Category("", [], []);
    mdPaths.forEach((element) => {
      rootCategory.merge(
        Category.fromFilePath(element, homeDirectory.toString()),
      );
    });

    return rootCategory;
  }

  async toFileList(): Promise<Map<PathLike, string>> {
    var result: Map<PathLike, string> = new Map<PathLike, string>();
    for (const article of this.articles) {
      for (const [key, value] of await article.toFileList()) {
        result.set(key, value);
      }
    }
    for (const subcat of this.subcategories) {
      for (const [key, value] of await subcat.toFileList()) {
        result.set(subcat.getSafeName() + "/" + key, value);
      }
    }
    return result;
  }

  async exportStaticSite(destination: PathLike): Promise<void> {
    const fileList: Map<PathLike, string> = await this.toFileList();

    fileList.forEach(async (value, key) => {
      const fileName = dirname.parse(destination + "/" + key);
      await fs.mkdir(fileName.dir, {
        recursive: true,
      });
      await fs.writeFile(fileName.dir+"/"+fileName.base, value, "utf8");
    });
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

  getSafeName(): string {
    return this.name; //TODO: Implement actual name sanitization, url encoding
  }

  toString(): string {
    const name: string = this.name != "" ? this.name : "ROOT";
    return "{" + name + ": " + this.articles + "" + this.subcategories + "}";
  }
}
