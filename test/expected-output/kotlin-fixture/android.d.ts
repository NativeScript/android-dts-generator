/* eslint-disable */

/// <reference path="android-declarations.d.ts"/>

declare namespace Upper {
	export namespace pkg {
		export class Widget {
			public static class: java.lang.Class<Upper.pkg.Widget>;
			public constructor();
		}
	}
}

declare namespace fixture {
	export class AlertPanel extends fixture.Panel {
		public static class: java.lang.Class<fixture.AlertPanel>;
		public constructor();
		public createPanel(param0: number): string | null;
		public createPanel(featureId: number): string;
	}
}

declare namespace fixture {
	export class Bounded<E>  extends java.lang.Object {
		public static class: java.lang.Class<fixture.Bounded<any>>;
		public constructor(error: E);
		public getError(): E;
	}
}

declare namespace fixture {
	export class Box<T>  extends java.lang.Object {
		public static class: java.lang.Class<fixture.Box<any>>;
		public constructor();
	}
}

declare namespace fixture {
	export class Buffer {
		public static class: java.lang.Class<fixture.Buffer>;
		public head: any /* fixture.Segment */;
		public segments: java.util.List<any /* fixture.Segment */>;
		public constructor(head: any /* fixture.Segment */ | null);
	}
}

declare namespace fixture {
	export class Cache {
		public static class: java.lang.Class<fixture.Cache>;
		public constructor();
	}
	export namespace Cache {
		export class Editor {
			public static class: java.lang.Class<fixture.Cache.Editor>;
			public constructor(outer: fixture.Cache, key: string, note: string | null);
			public getKey(): string;
			public getNote(): string | null;
			public commit(): boolean;
		}
	}
}

declare namespace fixture {
	export class Callbacks {
		public static class: java.lang.Class<fixture.Callbacks>;
		public constructor();
		public register(callback: any): void;
		public handlers(): java.util.Map<string,any>;
	}
}

declare namespace fixture {
	const Circle$base: Omit<typeof fixture.Shape, "Builder"> & (abstract new (...args: any[]) => fixture.Shape);
	export class Circle extends Circle$base {
		public static class: java.lang.Class<fixture.Circle>;
		public constructor();
	}
	export namespace Circle {
		export class Builder {
			public static class: java.lang.Class<fixture.Circle.Builder>;
			public constructor();
			public radius(value: number): fixture.Circle.Builder;
		}
	}
}

declare namespace fixture {
	export class Copyable<T>  extends java.lang.Object {
		public static class: java.lang.Class<fixture.Copyable<any>>;
		/**
		 * Constructs a new instance of the fixture.Copyable<any> interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			copyOf(): T | null;
		});
		public constructor();
		public copyOf(): T | null;
	}
}

declare namespace fixture {
	export class Disposable {
		public static class: java.lang.Class<fixture.Disposable>;
		/**
		 * Constructs a new instance of the fixture.Disposable interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			dispose(): void;
		});
		public constructor();
		public dispose(): void;
	}
}

declare namespace fixture {
	export class Factory {
		public static class: java.lang.Class<fixture.Factory>;
		public constructor();
	}
	export namespace Factory {
		export class Builder {
			public static class: java.lang.Class<fixture.Factory.Builder>;
			public create(): fixture.Factory;
			public static create(): fixture.Factory;
		}
	}
}

declare namespace fixture {
	export class HandleImpl extends fixture.Disposable {
		public static class: java.lang.Class<fixture.HandleImpl>;
		public dispose(): void;
		public handle(): number;
	}
}

declare namespace fixture {
	export class IntBox extends fixture.Box<any> {
		public static class: java.lang.Class<fixture.IntBox>;
	}
}

declare namespace fixture {
	export class Interceptor {
		public static class: java.lang.Class<fixture.Interceptor>;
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
			public static class: java.lang.Class<fixture.Interceptor.Companion>;
			public getNONE(): fixture.Interceptor;
			public static getNONE(): fixture.Interceptor;
		}
	}
}

declare namespace fixture {
	export class JavaHandle extends fixture.Disposable {
		public static class: java.lang.Class<fixture.JavaHandle>;
		/**
		 * Constructs a new instance of the fixture.JavaHandle interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			handle(): number;
			dispose(): void;
		});
		public constructor();
		public handle(): number;
		public dispose(): void;
	}
}

declare namespace fixture {
	export class JavaOuter {
		public static class: java.lang.Class<fixture.JavaOuter>;
		public constructor();
		public static describe(size: number, count: number, ratio: number, label: string): string;
		public format(size: number, count: number, ratio: number, label: string): string;
	}
	export namespace JavaOuter {
		export class Inner {
			public static class: java.lang.Class<fixture.JavaOuter.Inner>;
			public constructor(outer: fixture.JavaOuter, items: java.util.List<string>, size: number);
			public constructor(outer: fixture.JavaOuter, count: number);
		}
	}
}

declare namespace fixture {
	export class Limits {
		public static class: java.lang.Class<fixture.Limits>;
		public static INSTANCE: fixture.Limits;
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
}

declare namespace fixture {
	export class MediaKind {
		public static class: java.lang.Class<fixture.MediaKind>;
		public getValue(): string;
	}
	export namespace MediaKind {
		export class Companion {
			public static class: java.lang.Class<fixture.MediaKind.Companion>;
			public parse(value: string): fixture.MediaKind | null;
			public static parse(value: string): fixture.MediaKind | null;
			/** @deprecated */
			public "-deprecated_parse"(value: string): fixture.MediaKind | null;
			/** @deprecated */
			public static "-deprecated_parse"(value: string): fixture.MediaKind | null;
		}
	}
}

declare namespace fixture {
	export class Outer {
		public static class: java.lang.Class<fixture.Outer>;
		public constructor();
	}
	export namespace Outer {
		export class After {
			public static class: java.lang.Class<fixture.Outer.After>;
			public constructor();
		}
		export namespace Hidden {
			export class Visible {
				public static class: java.lang.Class<fixture.Outer.Hidden.Visible>;
				public constructor();
				public ping(): number;
				public owner(): any /* fixture.Outer.Hidden */;
			}
		}
	}
}

declare namespace fixture {
	export class PackageAliases {
		public static class: java.lang.Class<fixture.PackageAliases>;
		public constructor();
		public static take(left: fixture.aliases.a_.b.Left, right: fixture.aliases.a._b.Right): void;
		public static widget(): Upper.pkg.Widget;
	}
}

declare namespace fixture {
	export class Panel extends fixture.PanelCallback {
		public static class: java.lang.Class<fixture.Panel>;
		public constructor();
		public createPanel(featureId: number): string;
		public createPanel(param0: number): string;
	}
}

declare namespace fixture {
	export class PanelCallback {
		public static class: java.lang.Class<fixture.PanelCallback>;
		/**
		 * Constructs a new instance of the fixture.PanelCallback interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			createPanel(param0: number): string | null;
		});
		public constructor();
		public createPanel(param0: number): string | null;
	}
}

declare namespace fixture {
	export class Pool {
		public static class: java.lang.Class<fixture.Pool>;
		public constructor();
		public size(): number;
	}
}

declare namespace fixture {
	export namespace Registry {
		export class Companion {
			public static class: java.lang.Class<fixture.Registry.Companion>;
			public create(): any /* fixture.Registry */;
			public static create(): any /* fixture.Registry */;
		}
	}
}

declare namespace fixture {
	export class SegmentPool extends fixture.Pool {
		public static class: java.lang.Class<fixture.SegmentPool>;
		public constructor();
		public take(): any /* fixture.Segment */;
		public all(): java.util.List<any /* fixture.Segment */>;
	}
}

declare namespace fixture {
	export class Settings {
		public static class: java.lang.Class<fixture.Settings>;
		public label: string;
		public constructor();
		public getIdleCallback(): java.lang.Runnable | null;
		public setIdleCallback(idleCallback: java.lang.Runnable | null): void;
		public getLabel(): string;
		public setLabel(label: string): void;
	}
}

declare namespace fixture {
	export class Shape {
		public static class: java.lang.Class<fixture.Shape>;
		public constructor();
	}
	export namespace Shape {
		export class Builder {
			public static class: java.lang.Class<fixture.Shape.Builder>;
			public constructor();
			public corners(count: number): fixture.Shape.Builder;
		}
	}
}

declare namespace fixture {
	export class Text {
		public static class: java.lang.Class<fixture.Text>;
		public static INSTANCE: fixture.Text;
		public shout(receiver: string, times: number): string;
		public tagged(receiver: string, label: string | null): string;
	}
}

declare namespace fixture {
	export class Window {
		public static class: java.lang.Class<fixture.Window>;
		public constructor();
		public enable(scrim: number, label: string): string;
	}
}

declare namespace fixture {
	export namespace aliases {
		export namespace a {
			export namespace _b {
				export class Right {
					public static class: java.lang.Class<fixture.aliases.a._b.Right>;
					public constructor();
				}
			}
		}
	}
}

declare namespace fixture {
	export namespace aliases {
		export namespace a_ {
			export namespace b {
				export class Left {
					public static class: java.lang.Class<fixture.aliases.a_.b.Left>;
					public constructor();
				}
			}
		}
	}
}

//Generics information:
//fixture.Bounded:1
//fixture.Box:1
//fixture.Copyable:1

