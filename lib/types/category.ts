import type { Dirent } from "node:fs";
import { Article } from "./article.ts";
import * as fs from "node:fs/promises";
import * as path from "node:path";

export class Category {
  constructor(name: string, subcategories: Category[], articles: Article[]) {
    this.name = name;
    this.subcategories = subcategories;
    this.articles = articles;
  }

  static fromFilePath(entry: Dirent, homeDirectory: string): Category {
    const relativePath: string[] = path
      .relative(homeDirectory, entry.parentPath)
      .split(path.sep)
      .filter((element) => element !== "");

    const result: Category = new Category("", [], []);
    var bottomSubcategory: Category = result;

    relativePath.forEach((element) => {
      bottomSubcategory.subcategories = [new Category(element, [], [])];
      bottomSubcategory = bottomSubcategory.subcategories[0];
    });

    bottomSubcategory.articles = [new Article(entry)];

    return result;
  }

  static async fromRootDirectory(homeDirectory: string): Promise<Category> {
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
        Category.fromFilePath(element, homeDirectory),
      );
    });

    return rootCategory;
  }

  // Keys are output paths relative to the site root, always "/"-separated.
  async toFileList(): Promise<Map<string, string>> {
    var result: Map<string, string> = new Map<string, string>();
    for (const article of this.articles) {
      for (const [key, value] of await article.toFileList()) {
        result.set(key, value);
      }
    }
    for (const subcat of this.subcategories) {
      for (const [key, value] of await subcat.toFileList()) {
        result.set(path.posix.join(subcat.getSafeName(), key), value);
      }
    }
    return result;
  }

  async exportStaticSite(destination: string): Promise<void> {
    const fileList: Map<string, string> = await this.toFileList();

    for (const [key, value] of fileList) {
      const targetPath: string = path.join(destination, key);
      await fs.mkdir(path.dirname(targetPath), {
        recursive: true,
      });
      await fs.writeFile(targetPath, value, "utf8");
    }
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
