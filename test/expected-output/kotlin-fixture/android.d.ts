/* eslint-disable */

/// <reference path="android-declarations.d.ts"/>

declare namespace Upper {
	export namespace pkg {
		export class Widget {
			public static class: java.lang.Class<Upper.pkg.Widget>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<Upper.pkg.Widget.Initializers>);
		}
		export namespace Widget {
			export type Initializers =
				| [];
		}
	}
}

declare namespace fixture {
	export class AlertPanel extends fixture.Panel {
		public static class: java.lang.Class<fixture.AlertPanel>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.AlertPanel.Initializers>);
		public createPanel(param0: number): string | null;
		public createPanel(featureId: number): string;
	}
	export namespace AlertPanel {
		export type Initializers =
			| [];
	}
}

declare namespace fixture {
	export class Badge {
		public static class: java.lang.Class<fixture.Badge>;
		public constructor(label: string);
		public constructor(label: string, count: number);
		public constructor(options: androidNative.ClassOptions<fixture.Badge.Initializers>);
	}
	export namespace Badge {
		export type Initializers =
			| [label: string]
			| [label: string, count: number];
	}
}

declare namespace fixture {
	export class Bounded<E>  extends java.lang.Object {
		public static class: java.lang.Class<fixture.Bounded<any>>;
		public constructor(error: E);
		public constructor(options: androidNative.ClassOptions<fixture.Bounded.Initializers<E>>);
		public getError(): E;
	}
	export namespace Bounded {
		export type Initializers<E = any> =
			| [error: E];
	}
}

declare namespace fixture {
	export class Cache {
		public static class: java.lang.Class<fixture.Cache>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.Cache.Initializers>);
	}
	export namespace Cache {
		export type Initializers =
			| [];
		export class Editor {
			public static class: java.lang.Class<fixture.Cache.Editor>;
			public constructor(outer: fixture.Cache, key: string, note: string | null);
			public constructor(options: androidNative.ClassOptions<fixture.Cache.Editor.Initializers>);
			public getKey(): string;
			public getNote(): string | null;
			public commit(): boolean;
		}
		export namespace Editor {
			export type Initializers =
				| [outer: fixture.Cache, key: string, note: string | null];
		}
	}
}

declare namespace fixture {
	export class Callbacks {
		public static class: java.lang.Class<fixture.Callbacks>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.Callbacks.Initializers>);
		public register(callback: any): void;
		public handlers(): java.util.Map<string,any>;
	}
	export namespace Callbacks {
		export type Initializers =
			| [];
	}
}

declare namespace fixture {
	const Circle$base: Omit<typeof fixture.Shape, "Builder"> & (abstract new (...args: any[]) => fixture.Shape);
	export class Circle extends Circle$base {
		public static class: java.lang.Class<fixture.Circle>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.Circle.Initializers>);
	}
	export namespace Circle {
		export type Initializers =
			| [];
		export class Builder {
			public static class: java.lang.Class<fixture.Circle.Builder>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.Circle.Builder.Initializers>);
			public radius(value: number): fixture.Circle.Builder;
		}
		export namespace Builder {
			export type Initializers =
				| [];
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
	export class Describers {
		public static class: java.lang.Class<fixture.Describers>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.Describers.Initializers>);
	}
	export namespace Describers {
		export type Initializers =
			| [];
		export abstract class BaseDescriber extends fixture.Describers.ListDescriber {
			public static class: java.lang.Class<fixture.Describers.BaseDescriber>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.Describers.BaseDescriber.Initializers>);
			public describe(param0: number): string;
		}
		export namespace BaseDescriber {
			export type Initializers =
				| [];
		}
		export class DayDescriber extends fixture.Describers.BaseDescriber {
			public static class: java.lang.Class<fixture.Describers.DayDescriber>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.Describers.DayDescriber.Initializers>);
			public describe(position: number): string | null;
			public describe(param0: number): string;
		}
		export namespace DayDescriber {
			export type Initializers =
				| [];
		}
		export class Describer {
			public static class: java.lang.Class<fixture.Describers.Describer>;
			/**
			 * Constructs a new instance of the fixture.Describers$Describer interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
			 */
			public constructor(implementation: {
				describe(param0: number): string;
			});
			public constructor();
			public describe(param0: number): string;
		}
		export class ListDescriber extends fixture.Describers.Describer {
			public static class: java.lang.Class<fixture.Describers.ListDescriber>;
			/**
			 * Constructs a new instance of the fixture.Describers$ListDescriber interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
			 */
			public constructor(implementation: {
				describe(param0: number): string;
			});
			public constructor();
			public describe(param0: number): string;
		}
	}
}

declare namespace fixture {
	export class Factory {
		public static class: java.lang.Class<fixture.Factory>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.Factory.Initializers>);
	}
	export namespace Factory {
		export type Initializers =
			| [];
		export class Builder {
			public static class: java.lang.Class<fixture.Factory.Builder>;
			public create(): fixture.Factory;
			public static create(): fixture.Factory;
		}
	}
}

declare namespace fixture {
	export class Formatter {
		public static class: java.lang.Class<fixture.Formatter>;
		/**
		 * Constructs a new instance of the fixture.Formatter interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			format(param0: string): string;
			prefix?(): string;
		});
		public constructor();
		public format(param0: string): string;
		public prefix(): string;
	}
	export namespace Formatter {
		export class DefaultImpls {
			public static class: java.lang.Class<fixture.Formatter.DefaultImpls>;
			/** @deprecated */
			public static prefix($this: fixture.Formatter): string;
		}
	}
}

declare namespace fixture {
	export class Greeting extends fixture.Source {
		public static class: java.lang.Class<fixture.Greeting>;
		/**
		 * Constructs a new instance of the fixture.Greeting interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			get?(): string;
			get?(): any;
			name(): string;
		});
		public constructor();
		public get(): string;
		public get(): any;
		public name(): string;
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
	export class JavaOuter {
		public static class: java.lang.Class<fixture.JavaOuter>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.JavaOuter.Initializers>);
		public static describe(size: number, count: number, ratio: number, label: string): string;
		public format(size: number, count: number, ratio: number, label: string): string;
	}
	export namespace JavaOuter {
		export type Initializers =
			| [];
		export class Inner {
			public static class: java.lang.Class<fixture.JavaOuter.Inner>;
			public constructor(outer: fixture.JavaOuter, items: java.util.List<string>, size: number);
			public constructor(outer: fixture.JavaOuter, count: number);
			public constructor(options: androidNative.ClassOptions<fixture.JavaOuter.Inner.Initializers>);
		}
		export namespace Inner {
			export type Initializers =
				| [outer: fixture.JavaOuter, items: java.util.List<string>, size: number]
				| [outer: fixture.JavaOuter, count: number];
		}
	}
}

declare namespace fixture {
	export class KindClash {
		public static class: java.lang.Class<fixture.KindClash>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.KindClash.Initializers>);
	}
	export namespace KindClash {
		export type Initializers =
			| [];
		export class CountBase {
			public static class: java.lang.Class<fixture.KindClash.CountBase>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.CountBase.Initializers>);
			public count(): number;
		}
		export namespace CountBase {
			export type Initializers =
				| [];
		}
		export class CountField extends fixture.KindClash.CountBase {
			public static class: java.lang.Class<fixture.KindClash.CountField>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.CountField.Initializers>);
			/** count: string - rendered as any: a supertype declares count() as a method. */
			public count: any;
		}
		export namespace CountField {
			export type Initializers =
				| [];
		}
		export class LabelBase {
			public static class: java.lang.Class<fixture.KindClash.LabelBase>;
			public label: string;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.LabelBase.Initializers>);
		}
		export namespace LabelBase {
			export type Initializers =
				| [];
		}
		export class LabelMethods extends fixture.KindClash.LabelBase {
			public static class: java.lang.Class<fixture.KindClash.LabelMethods>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.LabelMethods.Initializers>);
			/** label(): string; label(index: number): string - rendered as any: a supertype declares label as a field. */
			public label: any;
		}
		export namespace LabelMethods {
			export type Initializers =
				| [];
		}
		export class Level1 {
			public static class: java.lang.Class<fixture.KindClash.Level1>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.Level1.Initializers>);
			public code(): string;
		}
		export namespace Level1 {
			export type Initializers =
				| [];
		}
		export class Level2 extends fixture.KindClash.Level1 {
			public static class: java.lang.Class<fixture.KindClash.Level2>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.Level2.Initializers>);
			/** code: string - rendered as any: a supertype declares code() as a method. */
			public code: any;
		}
		export namespace Level2 {
			export type Initializers =
				| [];
		}
		export class Level3 extends fixture.KindClash.Level2 {
			public static class: java.lang.Class<fixture.KindClash.Level3>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.Level3.Initializers>);
			/** code(): string; code(radix: number): string - rendered as any: a supertype declares code as a field. */
			public code: any;
		}
		export namespace Level3 {
			export type Initializers =
				| [];
		}
		export class SizeBase {
			public static class: java.lang.Class<fixture.KindClash.SizeBase>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.SizeBase.Initializers>);
			public size(): number;
		}
		export namespace SizeBase {
			export type Initializers =
				| [];
		}
		export class SizeLeaf extends fixture.KindClash.SizeBase {
			public static class: java.lang.Class<fixture.KindClash.SizeLeaf>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.SizeLeaf.Initializers>);
			public size(): number;
		}
		export namespace SizeLeaf {
			export type Initializers =
				| [];
		}
		export class TitleHolder {
			public static class: java.lang.Class<fixture.KindClash.TitleHolder>;
			public title: string;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.TitleHolder.Initializers>);
		}
		export namespace TitleHolder {
			export type Initializers =
				| [];
		}
		export class Titled {
			public static class: java.lang.Class<fixture.KindClash.Titled>;
			/**
			 * Constructs a new instance of the fixture.KindClash$Titled interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
			 */
			public constructor(implementation: {
				title(): string;
			});
			public constructor();
			public title(): string;
		}
		export abstract class TitledBase extends fixture.KindClash.Titled {
			public static class: java.lang.Class<fixture.KindClash.TitledBase>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.TitledBase.Initializers>);
			public title(): string;
		}
		export namespace TitledBase {
			export type Initializers =
				| [];
		}
		export abstract class TitledField extends fixture.KindClash.TitledBase {
			public static class: java.lang.Class<fixture.KindClash.TitledField>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.TitledField.Initializers>);
			/** title: string; title(): string - rendered as any: a supertype declares title() as a method. */
			public title: any;
		}
		export namespace TitledField {
			export type Initializers =
				| [];
		}
		export abstract class TitledHolder extends fixture.KindClash.TitleHolder implements fixture.KindClash.Titled {
			public static class: java.lang.Class<fixture.KindClash.TitledHolder>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.KindClash.TitledHolder.Initializers>);
			/** title(): string - rendered as any: a supertype declares title as a field. */
			public title: any;
		}
		export namespace TitledHolder {
			export type Initializers =
				| [];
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
	export class Outcome<T>  extends java.lang.Object {
		public static class: java.lang.Class<fixture.Outcome<any>>;
		public static "valueOrNull-impl"(param0: any): any;
		public static "toString-impl"(param0: any): string;
		public toString(): string;
		public static "hashCode-impl"(param0: any): number;
		public hashCode(): number;
		public static "equals-impl"(param0: any, other: any): boolean;
		public equals(other: any): boolean;
		public static "constructor-impl"(holder: any): any;
		public static "equals-impl0"(p1: any, p2: any): boolean;
	}
}

declare namespace fixture {
	export class Outer {
		public static class: java.lang.Class<fixture.Outer>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.Outer.Initializers>);
	}
	export namespace Outer {
		export type Initializers =
			| [];
		export class After {
			public static class: java.lang.Class<fixture.Outer.After>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.Outer.After.Initializers>);
		}
		export namespace After {
			export type Initializers =
				| [];
		}
		export namespace Hidden {
			export class Visible {
				public static class: java.lang.Class<fixture.Outer.Hidden.Visible>;
				public constructor();
				public constructor(options: androidNative.ClassOptions<fixture.Outer.Hidden.Visible.Initializers>);
				public ping(): number;
			}
			export namespace Visible {
				export type Initializers =
					| [];
			}
		}
	}
}

declare namespace fixture {
	export class Overloads {
		public static class: java.lang.Class<fixture.Overloads>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.Overloads.Initializers>);
	}
	export namespace Overloads {
		export type Initializers =
			| [];
		export class Handler extends fixture.Overloads.Listener {
			public static class: java.lang.Class<fixture.Overloads.Handler>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.Overloads.Handler.Initializers>);
			public onEvent(tag: string, id: number): void;
			public onLegacy(tag: string): void;
			/** @deprecated */
			public onCurrent(tag: string): void;
		}
		export namespace Handler {
			export type Initializers =
				| [];
		}
		export abstract class Labeler extends fixture.Overloads.Named {
			public static class: java.lang.Class<fixture.Overloads.Labeler>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.Overloads.Labeler.Initializers>);
			public label(text: string, index: number): void;
		}
		export namespace Labeler {
			export type Initializers =
				| [];
		}
		export class Listener {
			public static class: java.lang.Class<fixture.Overloads.Listener>;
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
			public static class: java.lang.Class<fixture.Overloads.Named>;
			/**
			 * Constructs a new instance of the fixture.Overloads$Named interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
			 */
			public constructor(implementation: {
				label?(text: string, index: number): void;
			});
			public constructor();
			public label(text: string, index: number): void;
		}
		export class Sizes {
			public static class: java.lang.Class<fixture.Overloads.Sizes>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.Overloads.Sizes.Initializers>);
			public resize(width: number): void;
		}
		export namespace Sizes {
			export type Initializers =
				| [];
		}
	}
}

declare namespace fixture {
	export class PackageAliases {
		public static class: java.lang.Class<fixture.PackageAliases>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.PackageAliases.Initializers>);
		public static take(left: fixture.aliases.a_.b.Left, right: fixture.aliases.a._b.Right): void;
		public static widget(): Upper.pkg.Widget;
	}
	export namespace PackageAliases {
		export type Initializers =
			| [];
	}
}

declare namespace fixture {
	export class Panel extends fixture.PanelCallback {
		public static class: java.lang.Class<fixture.Panel>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.Panel.Initializers>);
		public createPanel(featureId: number): string;
	}
	export namespace Panel {
		export type Initializers =
			| [];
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
	export class Ranker<T>  extends java.lang.Object {
		public static class: java.lang.Class<fixture.Ranker<any>>;
		/**
		 * Constructs a new instance of the fixture.Ranker<any> interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			rank(param0: T): number;
			rank(value: T, weight: number): number;
			reversed?(): fixture.Ranker<T>;
			equals?(param0: any): boolean;
			hashCode?(): number;
			toString?(): string;
		});
		public constructor();
		public rank(param0: T): number;
		public rank(value: T, weight: number): number;
		public reversed(): fixture.Ranker<T>;
		public static constant(rank: number): fixture.Ranker<any>;
		public equals(param0: any): boolean;
		public hashCode(): number;
		public toString(): string;
	}
}

declare namespace fixture {
	export class ScoredRanker<T>  extends fixture.Ranker<any> {
		public static class: java.lang.Class<fixture.ScoredRanker<any>>;
		/**
		 * Constructs a new instance of the fixture.ScoredRanker<any> interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			score(param0: any): number;
			rank(param0: any): number;
			rank(value: any, weight: number): number;
			reversed?(): fixture.Ranker<any>;
			equals?(param0: any): boolean;
			hashCode?(): number;
			toString?(): string;
		});
		public constructor();
		public score(param0: any): number;
		public rank(param0: any): number;
		public rank(value: any, weight: number): number;
		public reversed(): fixture.Ranker<any>;
		public static constant(rank: number): fixture.Ranker<any>;
		public equals(param0: any): boolean;
		public hashCode(): number;
		public toString(): string;
	}
}

declare namespace fixture {
	export class Session {
		public static class: java.lang.Class<fixture.Session>;
		/**
		 * Constructs a new instance of the fixture.Session interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			close(): void;
		});
		public constructor();
		public close(): void;
	}
	export namespace Session {
		export class Key {
			public static class: java.lang.Class<fixture.Session.Key>;
		}
	}
}

declare namespace fixture {
	export class Settings {
		public static class: java.lang.Class<fixture.Settings>;
		public label: string;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.Settings.Initializers>);
		public getIdleCallback(): java.lang.Runnable | null;
		public setIdleCallback(idleCallback: java.lang.Runnable | null): void;
		public getLabel(): string;
		public setLabel(label: string): void;
	}
	export namespace Settings {
		export type Initializers =
			| [];
	}
}

declare namespace fixture {
	export class Shape {
		public static class: java.lang.Class<fixture.Shape>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.Shape.Initializers>);
	}
	export namespace Shape {
		export type Initializers =
			| [];
		export class Builder {
			public static class: java.lang.Class<fixture.Shape.Builder>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<fixture.Shape.Builder.Initializers>);
			public corners(count: number): fixture.Shape.Builder;
		}
		export namespace Builder {
			export type Initializers =
				| [];
		}
	}
}

declare namespace fixture {
	export class Source {
		public static class: java.lang.Class<fixture.Source>;
		/**
		 * Constructs a new instance of the fixture.Source interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			get(): any;
			name(): string;
		});
		public constructor();
		public get(): any;
		public name(): string;
	}
}

declare namespace fixture {
	export class StrictRanker<T>  extends fixture.Ranker<any> {
		public static class: java.lang.Class<fixture.StrictRanker<any>>;
		/**
		 * Constructs a new instance of the fixture.StrictRanker<any> interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			reversed(): fixture.Ranker<any>;
			rank(param0: any): number;
			rank(value: any, weight: number): number;
			equals?(param0: any): boolean;
			hashCode?(): number;
			toString?(): string;
		});
		public constructor();
		public reversed(): fixture.Ranker<any>;
		public rank(param0: any): number;
		public rank(value: any, weight: number): number;
		public static constant(rank: number): fixture.Ranker<any>;
		public equals(param0: any): boolean;
		public hashCode(): number;
		public toString(): string;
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
	export class TimedSession extends fixture.Session {
		public static class: java.lang.Class<fixture.TimedSession>;
		/**
		 * Constructs a new instance of the fixture.TimedSession interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			timeout(): number;
			close(): void;
		});
		public constructor();
		public timeout(): number;
		public close(): void;
	}
}

declare namespace fixture {
	export class Window {
		public static class: java.lang.Class<fixture.Window>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<fixture.Window.Initializers>);
		public enable(scrim: number, label: string): string;
	}
	export namespace Window {
		export type Initializers =
			| [];
	}
}

declare namespace fixture {
	export namespace aliases {
		export namespace a {
			export namespace _b {
				export class Right {
					public static class: java.lang.Class<fixture.aliases.a._b.Right>;
					public constructor();
					public constructor(options: androidNative.ClassOptions<fixture.aliases.a._b.Right.Initializers>);
				}
				export namespace Right {
					export type Initializers =
						| [];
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
					public constructor(options: androidNative.ClassOptions<fixture.aliases.a_.b.Left.Initializers>);
				}
				export namespace Left {
					export type Initializers =
						| [];
				}
			}
		}
	}
}

declare namespace fixture {
	export namespace shadow {
		export class Holder {
			public static class: java.lang.Class<globalThis.fixture.shadow.Holder>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<globalThis.fixture.shadow.Holder.Initializers>);
		}
		export namespace Holder {
			export type Initializers =
				| [];
			export class Upper {
				public static class: java.lang.Class<globalThis.fixture.shadow.Holder.Upper>;
				public constructor();
				public constructor(options: androidNative.ClassOptions<globalThis.fixture.shadow.Holder.Upper.Initializers>);
				public widget(): globalThis.Upper.pkg.Widget;
			}
			export namespace Upper {
				export type Initializers =
					| [];
			}
		}
	}
}

declare namespace fixture {
	export namespace shadow {
		export class Sibling {
			public static class: java.lang.Class<globalThis.fixture.shadow.Sibling>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<globalThis.fixture.shadow.Sibling.Initializers>);
			public widget(): globalThis.Upper.pkg.Widget;
			public outer(): globalThis.fixture.JavaOuter;
		}
		export namespace Sibling {
			export type Initializers =
				| [];
		}
	}
}

declare namespace fixture {
	export namespace shadow {
		export namespace Upper {
			export class Badge {
				public static class: java.lang.Class<globalThis.fixture.shadow.Upper.Badge>;
				public constructor();
				public constructor(options: androidNative.ClassOptions<globalThis.fixture.shadow.Upper.Badge.Initializers>);
				public widget(): globalThis.Upper.pkg.Widget;
			}
			export namespace Badge {
				export type Initializers =
					| [];
			}
		}
	}
}

declare namespace fixture {
	export namespace shadow {
		export namespace fixture {
			export class Echo extends globalThis.fixture.Copyable<globalThis.fixture.shadow.fixture.Echo> {
				public static class: java.lang.Class<globalThis.fixture.shadow.fixture.Echo>;
				public constructor();
				public constructor(options: androidNative.ClassOptions<globalThis.fixture.shadow.fixture.Echo.Initializers>);
				public copyOf(): globalThis.fixture.shadow.fixture.Echo;
				public widget(): globalThis.Upper.pkg.Widget;
				public copyOf(): any;
			}
			export namespace Echo {
				export type Initializers =
					| [];
			}
		}
	}
}

declare namespace fixture {
	export namespace shadow {
		export namespace fixture {
			const Ellipse$base: Omit<typeof globalThis.fixture.Shape, "Builder"> & (abstract new (...args: any[]) => globalThis.fixture.Shape);
			export class Ellipse extends Ellipse$base {
				public static class: java.lang.Class<globalThis.fixture.shadow.fixture.Ellipse>;
				public constructor();
				public constructor(options: androidNative.ClassOptions<globalThis.fixture.shadow.fixture.Ellipse.Initializers>);
			}
			export namespace Ellipse {
				export type Initializers =
					| [];
				export class Builder {
					public static class: java.lang.Class<globalThis.fixture.shadow.fixture.Ellipse.Builder>;
					public constructor();
					public constructor(options: androidNative.ClassOptions<globalThis.fixture.shadow.fixture.Ellipse.Builder.Initializers>);
				}
				export namespace Builder {
					export type Initializers =
						| [];
				}
			}
		}
	}
}

//Generics information:
//fixture.Bounded:1
//fixture.Copyable:1
//fixture.Outcome:1
//fixture.Ranker:1
//fixture.ScoredRanker:1
//fixture.StrictRanker:1

