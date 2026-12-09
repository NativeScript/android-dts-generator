// Type-checks the expected output against the published Android platform typings.
//
// The generated declarations must never contain syntax or grammar errors (TS1xxx). The Kotlin
// fixture must type-check cleanly as well, and so must each output's android-declarations.d.ts
// next to the platform's. The AndroidX output is generated without --super, so the generator
// cannot repeat the overloads of the platform classes it extends; only its syntax is checked.
import ts from "typescript";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const platform = path.join(here, "node_modules/@nativescript/types-android/lib/android");

const checks = [
    { file: "../expected-output/kotlin-fixture/android.d.ts", allErrors: true },
    { file: "../expected-output/android.d.ts", allErrors: false },
];

let failed = false;
for (const check of checks) {
    const file = path.resolve(here, check.file);
    const declarations = path.join(path.dirname(file), "android-declarations.d.ts");
    const program = ts.createProgram({
        rootNames: [
            path.join(platform, "android-declarations.d.ts"),
            path.join(platform, "android-platform-37.d.ts"),
            declarations,
            file,
        ],
        options: { noEmit: true, strict: true, skipLibCheck: false, noResolve: true, lib: ["lib.es2020.d.ts"], types: [] },
    });

    for (const [checked, allErrors] of [[declarations, true], [file, check.allErrors]]) {
        const source = program.getSourceFile(checked);
        const diagnostics = [
            ...program.getSyntacticDiagnostics(source),
            ...program.getSemanticDiagnostics(source),
        ].filter((d) => allErrors || d.code < 2000);

        const name = path.relative(here, checked);
        for (const d of diagnostics) {
            const { line, character } = source.getLineAndCharacterOfPosition(d.start ?? 0);
            console.log(`${name}(${line + 1},${character + 1}): TS${d.code}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`);
        }
        console.log(`${name}: ${diagnostics.length} error(s)`);
        failed ||= diagnostics.length > 0;
    }
}
process.exit(failed ? 1 : 0);
