/* eslint-disable */
/// <reference path="./ns!Upper.pkg.d.ts" />
/// <reference path="./ns!fixture.aliases.a._b.d.ts" />
/// <reference path="./ns!fixture.aliases.a_.b.d.ts" />
/// <reference path="./android-declarations.d.ts" />

declare module "ns:native/android/fixture" {
	import * as ns_Upper_pkg from "ns:native/android/Upper.pkg";
	import * as ns_fixture from "ns:native/android/fixture";
	import * as ns_fixture_aliases_a_$_b from "ns:native/android/fixture.aliases.a._b";
	import * as ns_fixture_aliases_a$__b from "ns:native/android/fixture.aliases.a_.b";
	import * as ns_java_lang from "ns:native/android/java.lang";
	import * as ns_java_util from "ns:native/android/java.util";
	export class AlertPanel extends ns_fixture.Panel {
		public static class: ns_java_lang.Class<ns_fixture.AlertPanel>;
		public constructor();
		public createPanel(param0: number): string | null;
		public createPanel(featureId: number): string;
	}
	export class Bounded<E>  extends ns_java_lang.Object {
		public static class: ns_java_lang.Class<ns_fixture.Bounded<any>>;
		public constructor(error: E);
		public getError(): E;
	}
	export class Cache {
		public static class: ns_java_lang.Class<ns_fixture.Cache>;
		public constructor();
	}
	export namespace Cache {
		export class Editor {
			public static class: ns_java_lang.Class<ns_fixture.Cache.Editor>;
			public constructor(outer: ns_fixture.Cache, key: string, note: string | null);
			public getKey(): string;
			public getNote(): string | null;
			public commit(): boolean;
		}
	}
	export class Callbacks {
		public static class: ns_java_lang.Class<ns_fixture.Callbacks>;
		public constructor();
		public register(callback: any): void;
		public handlers(): ns_java_util.Map<string,any>;
	}
	const Circle$base: Omit<typeof ns_fixture.Shape, "Builder"> & (abstract new (...args: any[]) => ns_fixture.Shape);
	export class Circle extends Circle$base {
		public static class: ns_java_lang.Class<ns_fixture.Circle>;
		public constructor();
	}
	export namespace Circle {
		export class Builder {
			public static class: ns_java_lang.Class<ns_fixture.Circle.Builder>;
			public constructor();
			public radius(value: number): ns_fixture.Circle.Builder;
		}
	}
	export class Copyable<T>  extends ns_java_lang.Object {
		public static class: ns_java_lang.Class<ns_fixture.Copyable<any>>;
		/**
		 * Constructs a new instance of the fixture.Copyable<any> interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			copyOf(): T | null;
		});
		public constructor();
		public copyOf(): T | null;
	}
	export class Factory {
		public static class: ns_java_lang.Class<ns_fixture.Factory>;
		public constructor();
	}
	export namespace Factory {
		export class Builder {
			public static class: ns_java_lang.Class<ns_fixture.Factory.Builder>;
			public create(): ns_fixture.Factory;
			public static create(): ns_fixture.Factory;
		}
	}
	export class Interceptor {
		public static class: ns_java_lang.Class<ns_fixture.Interceptor>;
		/**
		 * Constructs a new instance of the fixture.Interceptor interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			intercept(param0: string): string;
		});
		public constructor();
		public intercept(param0: string): string;
	}
	export namespace Interceptor {
		export class Companion {
			public static class: ns_java_lang.Class<ns_fixture.Interceptor.Companion>;
			public getNONE(): ns_fixture.Interceptor;
			public static getNONE(): ns_fixture.Interceptor;
		}
	}
	export class JavaOuter {
		public static class: ns_java_lang.Class<ns_fixture.JavaOuter>;
		public constructor();
		public static describe(size: number, count: number, ratio: number, label: string): string;
		public format(size: number, count: number, ratio: number, label: string): string;
	}
	export namespace JavaOuter {
		export class Inner {
			public static class: ns_java_lang.Class<ns_fixture.JavaOuter.Inner>;
			public constructor(outer: ns_fixture.JavaOuter, items: ns_java_util.List<string>, size: number);
			public constructor(outer: ns_fixture.JavaOuter, count: number);
		}
	}
	export class Limits {
		public static class: ns_java_lang.Class<ns_fixture.Limits>;
		public static INSTANCE: ns_fixture.Limits;
		public static readonly MAX_COUNT = 42;
		public static readonly NEGATIVE = -7;
		public static readonly SAFE_LONG = 9007199254740991;
		/** Constant value: 9223372036854775807 */
		public static BIG_LONG: number;
		public static readonly RATIO = 0.10000000149011612;
		/** Constant value: NaN */
		public static NOT_A_NUMBER: number;
		public static readonly INITIAL = "x";
		public static readonly QUOTE = "\"";
		public static readonly ENABLED = true;
		public static readonly GREETING = "say \"hi\"\n\\ */ done";
	}
	export class MediaKind {
		public static class: ns_java_lang.Class<ns_fixture.MediaKind>;
		public getValue(): string;
	}
	export namespace MediaKind {
		export class Companion {
			public static class: ns_java_lang.Class<ns_fixture.MediaKind.Companion>;
			public parse(value: string): ns_fixture.MediaKind | null;
			public static parse(value: string): ns_fixture.MediaKind | null;
			/** @deprecated */
			public "-deprecated_parse"(value: string): ns_fixture.MediaKind | null;
			/** @deprecated */
			public static "-deprecated_parse"(value: string): ns_fixture.MediaKind | null;
		}
	}
	export class Outer {
		public static class: ns_java_lang.Class<ns_fixture.Outer>;
		public constructor();
	}
	export namespace Outer {
		export class After {
			public static class: ns_java_lang.Class<ns_fixture.Outer.After>;
			public constructor();
		}
		export namespace Hidden {
			export class Visible {
				public static class: ns_java_lang.Class<ns_fixture.Outer.Hidden.Visible>;
				public constructor();
				public ping(): number;
			}
		}
	}
	export class Overloads {
		public static class: ns_java_lang.Class<ns_fixture.Overloads>;
		public constructor();
	}
	export namespace Overloads {
		export class Handler extends ns_fixture.Overloads.Listener {
			public static class: ns_java_lang.Class<ns_fixture.Overloads.Handler>;
			public constructor();
			public onEvent(tag: string, id: number): void;
			public onLegacy(tag: string): void;
			/** @deprecated */
			public onCurrent(tag: string): void;
		}
		export abstract class Labeler extends ns_fixture.Overloads.Named {
			public static class: ns_java_lang.Class<ns_fixture.Overloads.Labeler>;
			public constructor();
			public label(text: string, index: number): void;
		}
		export class Listener {
			public static class: ns_java_lang.Class<ns_fixture.Overloads.Listener>;
			/**
			 * Constructs a new instance of the fixture.Overloads$Listener interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
			 */
			public constructor(implementation: {
				onEvent(param0: string, param1: number): void;
				onLegacy(param0: string): void;
				onCurrent(param0: string): void;
			});
			public constructor();
			public onEvent(param0: string, param1: number): void;
			/** @deprecated */
			public onLegacy(param0: string): void;
			public onCurrent(param0: string): void;
		}
		export class Named {
			public static class: ns_java_lang.Class<ns_fixture.Overloads.Named>;
			/**
			 * Constructs a new instance of the fixture.Overloads$Named interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
			 */
			public constructor(implementation: {
				label(text: string, index: number): void;
			});
			public constructor();
			public label(text: string, index: number): void;
		}
		export class Sizes {
			public static class: ns_java_lang.Class<ns_fixture.Overloads.Sizes>;
			public constructor();
			public resize(width: number): void;
		}
	}
	export class PackageAliases {
		public static class: ns_java_lang.Class<ns_fixture.PackageAliases>;
		public constructor();
		public static take(left: ns_fixture_aliases_a$__b.Left, right: ns_fixture_aliases_a_$_b.Right): void;
		public static widget(): ns_Upper_pkg.Widget;
	}
	export class Panel extends ns_fixture.PanelCallback {
		public static class: ns_java_lang.Class<ns_fixture.Panel>;
		public constructor();
		public createPanel(featureId: number): string;
	}
	export class PanelCallback {
		public static class: ns_java_lang.Class<ns_fixture.PanelCallback>;
		/**
		 * Constructs a new instance of the fixture.PanelCallback interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			createPanel(param0: number): string | null;
		});
		public constructor();
		public createPanel(param0: number): string | null;
	}
	export class Settings {
		public static class: ns_java_lang.Class<ns_fixture.Settings>;
		public label: string;
		public constructor();
		public getIdleCallback(): ns_java_lang.Runnable | null;
		public setIdleCallback(idleCallback: ns_java_lang.Runnable | null): void;
		public getLabel(): string;
		public setLabel(label: string): void;
	}
	export class Shape {
		public static class: ns_java_lang.Class<ns_fixture.Shape>;
		public constructor();
	}
	export namespace Shape {
		export class Builder {
			public static class: ns_java_lang.Class<ns_fixture.Shape.Builder>;
			public constructor();
			public corners(count: number): ns_fixture.Shape.Builder;
		}
	}
	export class Text {
		public static class: ns_java_lang.Class<ns_fixture.Text>;
		public static INSTANCE: ns_fixture.Text;
		public shout(receiver: string, times: number): string;
		public tagged(receiver: string, label: string | null): string;
	}
	export class Window {
		public static class: ns_java_lang.Class<ns_fixture.Window>;
		public constructor();
		public enable(scrim: number, label: string): string;
	}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/android/fixture": typeof import("ns:native/android/fixture");
	}
}

