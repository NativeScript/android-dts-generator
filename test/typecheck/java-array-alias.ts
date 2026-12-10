// A script, in a program whose only declarations are one generated android-declarations.d.ts.
declare const aliasJavaArray: import("ns:interop/android").JavaArray<number>;
declare const aliasLegacyArray: androidNative.Array<number>;
const toLegacyArray: androidNative.Array<number> = aliasJavaArray;
const toJavaArray: import("ns:interop/android").JavaArray<number> = aliasLegacyArray;
const aliasElement: number = aliasLegacyArray[0] + aliasLegacyArray.length;
