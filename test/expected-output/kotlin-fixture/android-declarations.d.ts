declare namespace androidNative {	interface Array<T> extends Record<number, T> { length: number; } }

declare namespace androidNative {
	/** The options object a native subclass's constructor takes. The runtime's ns:interop typings add its keys. */
	interface ClassOptions<A> { readonly "androidNative.ClassOptions"?: A }
}

