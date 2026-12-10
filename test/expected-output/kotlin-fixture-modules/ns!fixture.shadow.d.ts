/* eslint-disable */
/// <reference path="./ns!Upper.pkg.d.ts" />
/// <reference path="./ns!fixture.d.ts" />
/// <reference path="./android-declarations.d.ts" />

declare module "ns:native/android/fixture.shadow" {
	import * as ns_Upper_pkg from "ns:native/android/Upper.pkg";
	import * as ns_fixture from "ns:native/android/fixture";
	import * as ns_fixture_shadow from "ns:native/android/fixture.shadow";
	import * as ns_java_lang from "ns:native/android/java.lang";
	export class Holder {
		public static class: ns_java_lang.Class<ns_fixture_shadow.Holder>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture_shadow.Holder.Initializers>);
	}
	export namespace Holder {
		export type Initializers =
			| [];
		export class Upper {
			public static class: ns_java_lang.Class<ns_fixture_shadow.Holder.Upper>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture_shadow.Holder.Upper.Initializers>);
			public widget(): ns_Upper_pkg.Widget;
		}
		export namespace Upper {
			export type Initializers =
				| [];
		}
	}
	export class Sibling {
		public static class: ns_java_lang.Class<ns_fixture_shadow.Sibling>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture_shadow.Sibling.Initializers>);
		public widget(): ns_Upper_pkg.Widget;
		public outer(): ns_fixture.JavaOuter;
	}
	export namespace Sibling {
		export type Initializers =
			| [];
	}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/android/fixture.shadow": typeof import("ns:native/android/fixture.shadow");
	}
}

