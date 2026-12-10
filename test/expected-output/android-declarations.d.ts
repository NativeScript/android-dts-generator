declare namespace androidNative {	interface Array<T> extends Record<number, T> { length: number; } }

declare namespace androidNative {
	/** The options a native subclass passes on to super() of a class with a no-argument constructor. The runtime's ns:interop typings add its keys. */
	interface ClassOptions { readonly "androidNative.ClassOptions"?: never }
	/** The options a native subclass passes on to super() of a class without a no-argument constructor: only the ones Java passes when it creates the instance. */
	interface NativeOptions { readonly "androidNative.NativeOptions"?: never }
}

