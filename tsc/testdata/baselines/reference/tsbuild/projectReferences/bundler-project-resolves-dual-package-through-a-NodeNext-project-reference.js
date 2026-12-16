currentDirectory::/home/src/workspaces/solution
useCaseSensitiveFileNames::true
Input::
//// [/home/src/workspaces/solution/app/index.ts] *new* 
import { value as direct } from "dual";
import { value as indirect } from "../lib/index.js";
const result: typeof direct = indirect;
//// [/home/src/workspaces/solution/app/tsconfig.json] *new* 
{
    "compilerOptions": {
        "module": "esnext",
        "moduleResolution": "bundler",
        "noEmit": true
    },
    "references": [{ "path": "../lib" }],
    "files": ["index.ts"]
}
//// [/home/src/workspaces/solution/lib/index.ts] *new* 
export { value } from "dual";
//// [/home/src/workspaces/solution/lib/package.json] *new* 
{"type": "module"}
//// [/home/src/workspaces/solution/lib/tsconfig.json] *new* 
{
    "compilerOptions": {
        "composite": true,
        "module": "nodenext",
        "outDir": "dist"
    },
    "files": ["index.ts"]
}
//// [/home/src/workspaces/solution/node_modules/dual/index.d.cts] *new* 
export declare const value: "cjs";
//// [/home/src/workspaces/solution/node_modules/dual/index.d.mts] *new* 
export declare const value: "esm";
//// [/home/src/workspaces/solution/node_modules/dual/package.json] *new* 
{"exports": {"import": "./index.d.mts", "require": "./index.d.cts"}}

tsc -b app
ExitStatus:: Success
Output::
//// [/home/src/tslibs/TS/Lib/lib.es2026.full.d.ts] *Lib*
/// <reference no-default-lib="true"/>
interface Boolean {}
interface Function {}
interface CallableFunction {}
interface NewableFunction {}
interface IArguments {}
interface Number { toExponential: any; }
interface Object {}
interface RegExp {}
interface String { charAt: any; }
interface Array<T> { length: number; [n: number]: T; }
interface ReadonlyArray<T> {}
interface SymbolConstructor {
    (desc?: string | number): symbol;
    for(name: string): symbol;
    readonly toStringTag: symbol;
}
declare var Symbol: SymbolConstructor;
interface Symbol {
    readonly [Symbol.toStringTag]: string;
}
declare const console: { log(msg: any): void; };
//// [/home/src/workspaces/solution/app/tsconfig.tsbuildinfo] *new* 
{"version":"FakeTSVersion","root":["./index.ts"],"packageJsons":["../lib/package.json","../node_modules/dual/package.json"]}
//// [/home/src/workspaces/solution/app/tsconfig.tsbuildinfo.readable.baseline.txt] *new* 
{
  "version": "FakeTSVersion",
  "root": [
    {
      "files": [
        "./index.ts"
      ],
      "original": "./index.ts"
    }
  ],
  "packageJsons": [
    "../lib/package.json",
    "../node_modules/dual/package.json"
  ],
  "size": 124
}
//// [/home/src/workspaces/solution/lib/dist/index.d.ts] *new* 
export { value } from "dual";

//// [/home/src/workspaces/solution/lib/dist/index.js] *new* 
export { value } from "dual";

//// [/home/src/workspaces/solution/lib/dist/tsconfig.tsbuildinfo] *new* 
{"version":"FakeTSVersion","root":[3],"packageJsons":["../package.json","../../node_modules/dual/package.json"],"fileNames":["lib.es2026.full.d.ts","../../node_modules/dual/index.d.mts","../index.ts"],"fileInfos":[{"version":"8859c12c614ce56ba9a18e58384a198f-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };","affectsGlobalScope":true,"impliedNodeFormat":1},{"version":"af92a159d6eafc00dab16cb0407ac4ea-export declare const value: \"esm\";","impliedNodeFormat":99},{"version":"a67515850132ecfb49142b2d64d05932-export { value } from \"dual\";","signature":"3cc352ccbfad369164ed50deb23350ca-export { value } from \"dual\";\n","impliedNodeFormat":99}],"fileIdsList":[[2]],"options":{"composite":true,"module":199,"outDir":"./"},"referencedMap":[[3,1]],"latestChangedDtsFile":"./index.d.ts"}
//// [/home/src/workspaces/solution/lib/dist/tsconfig.tsbuildinfo.readable.baseline.txt] *new* 
{
  "version": "FakeTSVersion",
  "root": [
    {
      "files": [
        "../index.ts"
      ],
      "original": 3
    }
  ],
  "packageJsons": [
    "../package.json",
    "../../node_modules/dual/package.json"
  ],
  "fileNames": [
    "lib.es2026.full.d.ts",
    "../../node_modules/dual/index.d.mts",
    "../index.ts"
  ],
  "fileInfos": [
    {
      "fileName": "lib.es2026.full.d.ts",
      "version": "8859c12c614ce56ba9a18e58384a198f-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };",
      "signature": "8859c12c614ce56ba9a18e58384a198f-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };",
      "affectsGlobalScope": true,
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "8859c12c614ce56ba9a18e58384a198f-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };",
        "affectsGlobalScope": true,
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "../../node_modules/dual/index.d.mts",
      "version": "af92a159d6eafc00dab16cb0407ac4ea-export declare const value: \"esm\";",
      "signature": "af92a159d6eafc00dab16cb0407ac4ea-export declare const value: \"esm\";",
      "impliedNodeFormat": "ESNext",
      "original": {
        "version": "af92a159d6eafc00dab16cb0407ac4ea-export declare const value: \"esm\";",
        "impliedNodeFormat": 99
      }
    },
    {
      "fileName": "../index.ts",
      "version": "a67515850132ecfb49142b2d64d05932-export { value } from \"dual\";",
      "signature": "3cc352ccbfad369164ed50deb23350ca-export { value } from \"dual\";\n",
      "impliedNodeFormat": "ESNext",
      "original": {
        "version": "a67515850132ecfb49142b2d64d05932-export { value } from \"dual\";",
        "signature": "3cc352ccbfad369164ed50deb23350ca-export { value } from \"dual\";\n",
        "impliedNodeFormat": 99
      }
    }
  ],
  "fileIdsList": [
    [
      "../../node_modules/dual/index.d.mts"
    ]
  ],
  "options": {
    "composite": true,
    "module": 199,
    "outDir": "./"
  },
  "referencedMap": {
    "../index.ts": [
      "../../node_modules/dual/index.d.mts"
    ]
  },
  "latestChangedDtsFile": "./index.d.ts",
  "size": 1413
}

lib/tsconfig.json::
SemanticDiagnostics::
*refresh*    /home/src/tslibs/TS/Lib/lib.es2026.full.d.ts
*refresh*    /home/src/workspaces/solution/node_modules/dual/index.d.mts
*refresh*    /home/src/workspaces/solution/lib/index.ts
Signatures::
(stored at emit) /home/src/workspaces/solution/lib/index.ts

app/tsconfig.json::
SemanticDiagnostics::
*refresh*    /home/src/tslibs/TS/Lib/lib.es2026.full.d.ts
*refresh*    /home/src/workspaces/solution/node_modules/dual/index.d.mts
*refresh*    /home/src/workspaces/solution/lib/dist/index.d.ts
*refresh*    /home/src/workspaces/solution/app/index.ts
Signatures::
