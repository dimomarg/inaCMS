import minimist from "minimist";
import * as path from "node:path";

export class Arguments{
    static parseArgs(args:string[]) : Arguments{
        const minimistResult:minimist.ParsedArgs = minimist(args);
        const result: Arguments = new Arguments();
        if (typeof(minimistResult.serve) === "boolean"){
            result.serve = minimistResult.serve;
        }

        if (typeof(minimistResult._[0]) === "string"){
            result.homeDirectory = path.resolve(minimistResult._[0]);
        }

        if (typeof(minimistResult._[1]) === "string"){
            result.outputDirectory = path.resolve(minimistResult._[1]);
        }

        return result;
    }

    homeDirectory: string = path.resolve(".");
    outputDirectory: string = path.resolve("output");
    serve:boolean = false;
}
