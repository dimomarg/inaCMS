export class SiteConfig{

    static fromJson(json:string) : SiteConfig{
        const result:SiteConfig = JSON.parse(json);
        return result;
    }

    siteName: string = "Default Sitename";
    homepage: string = "index.md";
}