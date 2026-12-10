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
		public constructor(options: androidNative.ClassOptions<ns_fixture.AlertPanel.Initializers>);
		public createPanel(param0: number): string | null;
		public createPanel(featureId: number): string;
	}
	export namespace AlertPanel {
		export type Initializers =
			| [];
	}
	export class Badge {
		public static class: ns_java_lang.Class<ns_fixture.Badge>;
		public constructor(label: string);
		public constructor(label: string, count: number);
		public constructor(options: androidNative.ClassOptions<ns_fixture.Badge.Initializers>);
	}
	export namespace Badge {
		export type Initializers =
			| [label: string]
			| [label: string, count: number];
	}
	export class Bounded<E>  extends ns_java_lang.Object {
		public static class: ns_java_lang.Class<ns_fixture.Bounded<any>>;
		public constructor(error: E);
		public constructor(options: androidNative.ClassOptions<ns_fixture.Bounded.Initializers<E>>);
		public getError(): E;
	}
	export namespace Bounded {
		export type Initializers<E = any> =
			| [error: E];
	}
	export class Cache {
		public static class: ns_java_lang.Class<ns_fixture.Cache>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.Cache.Initializers>);
	}
	export namespace Cache {
		export type Initializers =
			| [];
		export class Editor {
			public static class: ns_java_lang.Class<ns_fixture.Cache.Editor>;
			public constructor(outer: ns_fixture.Cache, key: string, note: string | null);
			public constructor(options: androidNative.ClassOptions<ns_fixture.Cache.Editor.Initializers>);
			public getKey(): string;
			public getNote(): string | null;
			public commit(): boolean;
		}
		export namespace Editor {
			export type Initializers =
				| [outer: ns_fixture.Cache, key: string, note: string | null];
		}
	}
	export class Callbacks {
		public static class: ns_java_lang.Class<ns_fixture.Callbacks>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.Callbacks.Initializers>);
		public register(callback: any): void;
		public handlers(): ns_java_util.Map<string,any>;
	}
	export namespace Callbacks {
		export type Initializers =
			| [];
	}
	const Circle$base: Omit<typeof ns_fixture.Shape, "Builder"> & (abstract new (...args: any[]) => ns_fixture.Shape);
	export class Circle extends Circle$base {
		public static class: ns_java_lang.Class<ns_fixture.Circle>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.Circle.Initializers>);
	}
	export namespace Circle {
		export type Initializers =
			| [];
		export class Builder {
			public static class: ns_java_lang.Class<ns_fixture.Circle.Builder>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.Circle.Builder.Initializers>);
			public radius(value: number): ns_fixture.Circle.Builder;
		}
		export namespace Builder {
			export type Initializers =
				| [];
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
	export class Describers {
		public static class: ns_java_lang.Class<ns_fixture.Describers>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.Describers.Initializers>);
	}
	export namespace Describers {
		export type Initializers =
			| [];
		export abstract class BaseDescriber extends ns_fixture.Describers.ListDescriber {
			public static class: ns_java_lang.Class<ns_fixture.Describers.BaseDescriber>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.Describers.BaseDescriber.Initializers>);
			public describe(param0: number): string;
		}
		export namespace BaseDescriber {
			export type Initializers =
				| [];
		}
		export class DayDescriber extends ns_fixture.Describers.BaseDescriber {
			public static class: ns_java_lang.Class<ns_fixture.Describers.DayDescriber>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.Describers.DayDescriber.Initializers>);
			public describe(position: number): string | null;
			public describe(param0: number): string;
		}
		export namespace DayDescriber {
			export type Initializers =
				| [];
		}
		export class Describer {
			public static class: ns_java_lang.Class<ns_fixture.Describers.Describer>;
			/**
			 * Constructs a new instance of the fixture.Describers$Describer interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
			 */
			public constructor(implementation: {
				describe(param0: number): string;
			});
			public constructor();
			public describe(param0: number): string;
		}
		export class ListDescriber extends ns_fixture.Describers.Describer {
			public static class: ns_java_lang.Class<ns_fixture.Describers.ListDescriber>;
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
	export class Factory {
		public static class: ns_java_lang.Class<ns_fixture.Factory>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.Factory.Initializers>);
	}
	export namespace Factory {
		export type Initializers =
			| [];
		export class Builder {
			public static class: ns_java_lang.Class<ns_fixture.Factory.Builder>;
			public create(): ns_fixture.Factory;
			public static create(): ns_fixture.Factory;
		}
	}
	export class Formatter {
		public static class: ns_java_lang.Class<ns_fixture.Formatter>;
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
			public static class: ns_java_lang.Class<ns_fixture.Formatter.DefaultImpls>;
			/** @deprecated */
			public static prefix($this: ns_fixture.Formatter): string;
		}
	}
	export class Greeting extends ns_fixture.Source {
		public static class: ns_java_lang.Class<ns_fixture.Greeting>;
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
		public constructor(options: androidNative.ClassOptions<ns_fixture.JavaOuter.Initializers>);
		public static describe(size: number, count: number, ratio: number, label: string): string;
		public format(size: number, count: number, ratio: number, label: string): string;
	}
	export namespace JavaOuter {
		export type Initializers =
			| [];
		export class Inner {
			public static class: ns_java_lang.Class<ns_fixture.JavaOuter.Inner>;
			public constructor(outer: ns_fixture.JavaOuter, items: ns_java_util.List<string>, size: number);
			public constructor(outer: ns_fixture.JavaOuter, count: number);
			public constructor(options: androidNative.ClassOptions<ns_fixture.JavaOuter.Inner.Initializers>);
		}
		export namespace Inner {
			export type Initializers =
				| [outer: ns_fixture.JavaOuter, items: ns_java_util.List<string>, size: number]
				| [outer: ns_fixture.JavaOuter, count: number];
		}
	}
	export class KindClash {
		public static class: ns_java_lang.Class<ns_fixture.KindClash>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.Initializers>);
	}
	export namespace KindClash {
		export type Initializers =
			| [];
		export class CountBase {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.CountBase>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.CountBase.Initializers>);
			public count(): number;
		}
		export namespace CountBase {
			export type Initializers =
				| [];
		}
		export class CountField extends ns_fixture.KindClash.CountBase {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.CountField>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.CountField.Initializers>);
			/** count: string - rendered as any: a supertype declares count() as a method. */
			public count: any;
		}
		export namespace CountField {
			export type Initializers =
				| [];
		}
		export class LabelBase {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.LabelBase>;
			public label: string;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.LabelBase.Initializers>);
		}
		export namespace LabelBase {
			export type Initializers =
				| [];
		}
		export class LabelMethods extends ns_fixture.KindClash.LabelBase {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.LabelMethods>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.LabelMethods.Initializers>);
			/** label(): string; label(index: number): string - rendered as any: a supertype declares label as a field. */
			public label: any;
		}
		export namespace LabelMethods {
			export type Initializers =
				| [];
		}
		export class Level1 {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.Level1>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.Level1.Initializers>);
			public code(): string;
		}
		export namespace Level1 {
			export type Initializers =
				| [];
		}
		export class Level2 extends ns_fixture.KindClash.Level1 {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.Level2>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.Level2.Initializers>);
			/** code: string - rendered as any: a supertype declares code() as a method. */
			public code: any;
		}
		export namespace Level2 {
			export type Initializers =
				| [];
		}
		export class Level3 extends ns_fixture.KindClash.Level2 {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.Level3>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.Level3.Initializers>);
			/** code(): string; code(radix: number): string - rendered as any: a supertype declares code as a field. */
			public code: any;
		}
		export namespace Level3 {
			export type Initializers =
				| [];
		}
		export class SizeBase {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.SizeBase>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.SizeBase.Initializers>);
			public size(): number;
		}
		export namespace SizeBase {
			export type Initializers =
				| [];
		}
		export class SizeLeaf extends ns_fixture.KindClash.SizeBase {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.SizeLeaf>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.SizeLeaf.Initializers>);
			public size(): number;
		}
		export namespace SizeLeaf {
			export type Initializers =
				| [];
		}
		export class TitleHolder {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.TitleHolder>;
			public title: string;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.TitleHolder.Initializers>);
		}
		export namespace TitleHolder {
			export type Initializers =
				| [];
		}
		export class Titled {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.Titled>;
			/**
			 * Constructs a new instance of the fixture.KindClash$Titled interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
			 */
			public constructor(implementation: {
				title(): string;
			});
			public constructor();
			public title(): string;
		}
		export abstract class TitledBase extends ns_fixture.KindClash.Titled {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.TitledBase>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.TitledBase.Initializers>);
			public title(): string;
		}
		export namespace TitledBase {
			export type Initializers =
				| [];
		}
		export abstract class TitledField extends ns_fixture.KindClash.TitledBase {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.TitledField>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.TitledField.Initializers>);
			/** title: string; title(): string - rendered as any: a supertype declares title() as a method. */
			public title: any;
		}
		export namespace TitledField {
			export type Initializers =
				| [];
		}
		export abstract class TitledHolder extends ns_fixture.KindClash.TitleHolder implements ns_fixture.KindClash.Titled {
			public static class: ns_java_lang.Class<ns_fixture.KindClash.TitledHolder>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.KindClash.TitledHolder.Initializers>);
			/** title(): string - rendered as any: a supertype declares title as a field. */
			public title: any;
		}
		export namespace TitledHolder {
			export type Initializers =
				| [];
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
	export class Outcome<T>  extends ns_java_lang.Object {
		public static class: ns_java_lang.Class<ns_fixture.Outcome<any>>;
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
	export class Outer {
		public static class: ns_java_lang.Class<ns_fixture.Outer>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.Outer.Initializers>);
	}
	export namespace Outer {
		export type Initializers =
			| [];
		export class After {
			public static class: ns_java_lang.Class<ns_fixture.Outer.After>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.Outer.After.Initializers>);
		}
		export namespace After {
			export type Initializers =
				| [];
		}
		export namespace Hidden {
			export class Visible {
				public static class: ns_java_lang.Class<ns_fixture.Outer.Hidden.Visible>;
				public constructor();
				public constructor(options: androidNative.ClassOptions<ns_fixture.Outer.Hidden.Visible.Initializers>);
				public ping(): number;
			}
			export namespace Visible {
				export type Initializers =
					| [];
			}
		}
	}
	export class Overloads {
		public static class: ns_java_lang.Class<ns_fixture.Overloads>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.Overloads.Initializers>);
	}
	export namespace Overloads {
		export type Initializers =
			| [];
		export class Handler extends ns_fixture.Overloads.Listener {
			public static class: ns_java_lang.Class<ns_fixture.Overloads.Handler>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.Overloads.Handler.Initializers>);
			public onEvent(tag: string, id: number): void;
			public onLegacy(tag: string): void;
			/** @deprecated */
			public onCurrent(tag: string): void;
		}
		export namespace Handler {
			export type Initializers =
				| [];
		}
		export abstract class Labeler extends ns_fixture.Overloads.Named {
			public static class: ns_java_lang.Class<ns_fixture.Overloads.Labeler>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.Overloads.Labeler.Initializers>);
			public label(text: string, index: number): void;
		}
		export namespace Labeler {
			export type Initializers =
				| [];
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
				label?(text: string, index: number): void;
			});
			public constructor();
			public label(text: string, index: number): void;
		}
		export class Sizes {
			public static class: ns_java_lang.Class<ns_fixture.Overloads.Sizes>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.Overloads.Sizes.Initializers>);
			public resize(width: number): void;
		}
		export namespace Sizes {
			export type Initializers =
				| [];
		}
	}
	export class PackageAliases {
		public static class: ns_java_lang.Class<ns_fixture.PackageAliases>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.PackageAliases.Initializers>);
		public static take(left: ns_fixture_aliases_a$__b.Left, right: ns_fixture_aliases_a_$_b.Right): void;
		public static widget(): ns_Upper_pkg.Widget;
	}
	export namespace PackageAliases {
		export type Initializers =
			| [];
	}
	export class Panel extends ns_fixture.PanelCallback {
		public static class: ns_java_lang.Class<ns_fixture.Panel>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.Panel.Initializers>);
		public createPanel(featureId: number): string;
	}
	export namespace Panel {
		export type Initializers =
			| [];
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
	export class Ranker<T>  extends ns_java_lang.Object {
		public static class: ns_java_lang.Class<ns_fixture.Ranker<any>>;
		/**
		 * Constructs a new instance of the fixture.Ranker<any> interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			rank(param0: T): number;
			rank(value: T, weight: number): number;
			reversed?(): ns_fixture.Ranker<T>;
			equals?(param0: any): boolean;
			hashCode?(): number;
			toString?(): string;
		});
		public constructor();
		public rank(param0: T): number;
		public rank(value: T, weight: number): number;
		public reversed(): ns_fixture.Ranker<T>;
		public static constant(rank: number): ns_fixture.Ranker<any>;
		public equals(param0: any): boolean;
		public hashCode(): number;
		public toString(): string;
	}
	export class ScoredRanker<T>  extends ns_fixture.Ranker<any> {
		public static class: ns_java_lang.Class<ns_fixture.ScoredRanker<any>>;
		/**
		 * Constructs a new instance of the fixture.ScoredRanker<any> interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			score(param0: any): number;
			rank(param0: any): number;
			rank(value: any, weight: number): number;
			reversed?(): ns_fixture.Ranker<any>;
			equals?(param0: any): boolean;
			hashCode?(): number;
			toString?(): string;
		});
		public constructor();
		public score(param0: any): number;
		public rank(param0: any): number;
		public rank(value: any, weight: number): number;
		public reversed(): ns_fixture.Ranker<any>;
		public static constant(rank: number): ns_fixture.Ranker<any>;
		public equals(param0: any): boolean;
		public hashCode(): number;
		public toString(): string;
	}
	export class Session {
		public static class: ns_java_lang.Class<ns_fixture.Session>;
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
			public static class: ns_java_lang.Class<ns_fixture.Session.Key>;
		}
	}
	export class Settings {
		public static class: ns_java_lang.Class<ns_fixture.Settings>;
		public label: string;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.Settings.Initializers>);
		public getIdleCallback(): ns_java_lang.Runnable | null;
		public setIdleCallback(idleCallback: ns_java_lang.Runnable | null): void;
		public getLabel(): string;
		public setLabel(label: string): void;
	}
	export namespace Settings {
		export type Initializers =
			| [];
	}
	export class Shape {
		public static class: ns_java_lang.Class<ns_fixture.Shape>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.Shape.Initializers>);
	}
	export namespace Shape {
		export type Initializers =
			| [];
		export class Builder {
			public static class: ns_java_lang.Class<ns_fixture.Shape.Builder>;
			public constructor();
			public constructor(options: androidNative.ClassOptions<ns_fixture.Shape.Builder.Initializers>);
			public corners(count: number): ns_fixture.Shape.Builder;
		}
		export namespace Builder {
			export type Initializers =
				| [];
		}
	}
	export class Source {
		public static class: ns_java_lang.Class<ns_fixture.Source>;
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
	export class StrictRanker<T>  extends ns_fixture.Ranker<any> {
		public static class: ns_java_lang.Class<ns_fixture.StrictRanker<any>>;
		/**
		 * Constructs a new instance of the fixture.StrictRanker<any> interface with the provided implementation. An empty constructor exists calling super() when extending the interface class.
		 */
		public constructor(implementation: {
			reversed(): ns_fixture.Ranker<any>;
			rank(param0: any): number;
			rank(value: any, weight: number): number;
			equals?(param0: any): boolean;
			hashCode?(): number;
			toString?(): string;
		});
		public constructor();
		public reversed(): ns_fixture.Ranker<any>;
		public rank(param0: any): number;
		public rank(value: any, weight: number): number;
		public static constant(rank: number): ns_fixture.Ranker<any>;
		public equals(param0: any): boolean;
		public hashCode(): number;
		public toString(): string;
	}
	export class Text {
		public static class: ns_java_lang.Class<ns_fixture.Text>;
		public static INSTANCE: ns_fixture.Text;
		public shout(receiver: string, times: number): string;
		public tagged(receiver: string, label: string | null): string;
	}
	export class TimedSession extends ns_fixture.Session {
		public static class: ns_java_lang.Class<ns_fixture.TimedSession>;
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
	export class Window {
		public static class: ns_java_lang.Class<ns_fixture.Window>;
		public constructor();
		public constructor(options: androidNative.ClassOptions<ns_fixture.Window.Initializers>);
		public enable(scrim: number, label: string): string;
	}
	export namespace Window {
		export type Initializers =
			| [];
	}
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/android/fixture": typeof import("ns:native/android/fixture");
	}
}

