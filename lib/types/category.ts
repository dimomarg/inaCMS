import type { PathLike } from "node:fs";

export class Category{
    constructor(name:string, parent: Category | undefined){
        this.name = name;
        this.parent = parent;
    }

    static fromFilePath(path : PathLike | string[]) : Category | undefined {
        if (Array.isArray(path)){
            path = path as string[];
            const length:number = path.length;
            
            if (length == 0) {
                return undefined;
            }

            if (path[length-1].endsWith(".md")){
                return this.fromFilePath(path.slice(0, -2));
            }

            return new Category(path[length-1], this.fromFilePath(path.slice(0, -2)));

        }else{
            path = path.toString().split("/");
            return this.fromFilePath(path);
        }
    }

    name: string;
    parent: Category | undefined;

    toString(): string{
        const result = "/"+this.name;
        if (this.parent === undefined){
            return result;
        }
        return this.parent.toString()+result;
    }
}