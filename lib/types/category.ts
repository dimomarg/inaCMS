export class Category{
    constructor(name:string, parent: Category | undefined){
        this.name = name;
        this.parent = parent;
    }
    name: string;
    parent: Category | undefined;
}