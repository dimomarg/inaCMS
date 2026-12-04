import minimist from "minimist";

export class Arguments{
    static parseArgs(args:string[]) : Arguments{
        const minimistResult:minimist.ParsedArgs = minimist(args);
        const result: Arguments = new Arguments();
        if (typeof(minimistResult.serve) === "boolean"){
            result.serve = minimistResult.serve;
        }

        if (typeof(minimistResult._[0]) === "string"){
            result.homeDirectory = minimistResult._["0"];
        }

        if (typeof(minimistResult._[1]) === "string"){
            result.homeDirectory = minimistResult._["1"];
        }

        return result;
    }

    homeDirectory: string = "./";
    outputDirectory: string = "./output/"
    serve:boolean = false;
}