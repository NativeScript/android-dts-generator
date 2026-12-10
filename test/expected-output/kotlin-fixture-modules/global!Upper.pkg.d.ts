/* eslint-disable */
/// <reference path="./ns!Upper.pkg.d.ts" />

declare namespace Upper.pkg {
	const Widget: typeof import("ns:native/android/Upper.pkg").Widget;
	type Widget = import("ns:native/android/Upper.pkg").Widget;
	namespace Widget {
		type Initializers = import("ns:native/android/Upper.pkg").Widget.Initializers;
	}
}

