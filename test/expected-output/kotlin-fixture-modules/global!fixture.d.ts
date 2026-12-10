/* eslint-disable */
/// <reference path="./ns!fixture.d.ts" />

declare namespace fixture {
	const AlertPanel: typeof import("ns:native/android/fixture").AlertPanel;
	type AlertPanel = import("ns:native/android/fixture").AlertPanel;
	const Badge: typeof import("ns:native/android/fixture").Badge;
	type Badge = import("ns:native/android/fixture").Badge;
	const Bounded: typeof import("ns:native/android/fixture").Bounded;
	type Bounded<E = any> = import("ns:native/android/fixture").Bounded<E>;
	const Cache: typeof import("ns:native/android/fixture").Cache;
	type Cache = import("ns:native/android/fixture").Cache;
	const Callbacks: typeof import("ns:native/android/fixture").Callbacks;
	type Callbacks = import("ns:native/android/fixture").Callbacks;
	const Circle: typeof import("ns:native/android/fixture").Circle;
	type Circle = import("ns:native/android/fixture").Circle;
	const Copyable: typeof import("ns:native/android/fixture").Copyable;
	type Copyable<T = any> = import("ns:native/android/fixture").Copyable<T>;
	const Describers: typeof import("ns:native/android/fixture").Describers;
	type Describers = import("ns:native/android/fixture").Describers;
	const Factory: typeof import("ns:native/android/fixture").Factory;
	type Factory = import("ns:native/android/fixture").Factory;
	const Formatter: typeof import("ns:native/android/fixture").Formatter;
	type Formatter = import("ns:native/android/fixture").Formatter;
	const Greeting: typeof import("ns:native/android/fixture").Greeting;
	type Greeting = import("ns:native/android/fixture").Greeting;
	const Interceptor: typeof import("ns:native/android/fixture").Interceptor;
	type Interceptor = import("ns:native/android/fixture").Interceptor;
	const JavaOuter: typeof import("ns:native/android/fixture").JavaOuter;
	type JavaOuter = import("ns:native/android/fixture").JavaOuter;
	const KindClash: typeof import("ns:native/android/fixture").KindClash;
	type KindClash = import("ns:native/android/fixture").KindClash;
	const Limits: typeof import("ns:native/android/fixture").Limits;
	type Limits = import("ns:native/android/fixture").Limits;
	const MediaKind: typeof import("ns:native/android/fixture").MediaKind;
	type MediaKind = import("ns:native/android/fixture").MediaKind;
	const Outcome: typeof import("ns:native/android/fixture").Outcome;
	type Outcome<T = any> = import("ns:native/android/fixture").Outcome<T>;
	const Outer: typeof import("ns:native/android/fixture").Outer;
	type Outer = import("ns:native/android/fixture").Outer;
	const Overloads: typeof import("ns:native/android/fixture").Overloads;
	type Overloads = import("ns:native/android/fixture").Overloads;
	const PackageAliases: typeof import("ns:native/android/fixture").PackageAliases;
	type PackageAliases = import("ns:native/android/fixture").PackageAliases;
	const Panel: typeof import("ns:native/android/fixture").Panel;
	type Panel = import("ns:native/android/fixture").Panel;
	const PanelCallback: typeof import("ns:native/android/fixture").PanelCallback;
	type PanelCallback = import("ns:native/android/fixture").PanelCallback;
	const Ranker: typeof import("ns:native/android/fixture").Ranker;
	type Ranker<T = any> = import("ns:native/android/fixture").Ranker<T>;
	const ScoredRanker: typeof import("ns:native/android/fixture").ScoredRanker;
	type ScoredRanker<T = any> = import("ns:native/android/fixture").ScoredRanker<T>;
	const Session: typeof import("ns:native/android/fixture").Session;
	type Session = import("ns:native/android/fixture").Session;
	const Settings: typeof import("ns:native/android/fixture").Settings;
	type Settings = import("ns:native/android/fixture").Settings;
	const Shape: typeof import("ns:native/android/fixture").Shape;
	type Shape = import("ns:native/android/fixture").Shape;
	const Source: typeof import("ns:native/android/fixture").Source;
	type Source = import("ns:native/android/fixture").Source;
	const StrictRanker: typeof import("ns:native/android/fixture").StrictRanker;
	type StrictRanker<T = any> = import("ns:native/android/fixture").StrictRanker<T>;
	const Text: typeof import("ns:native/android/fixture").Text;
	type Text = import("ns:native/android/fixture").Text;
	const TimedSession: typeof import("ns:native/android/fixture").TimedSession;
	type TimedSession = import("ns:native/android/fixture").TimedSession;
	const Window: typeof import("ns:native/android/fixture").Window;
	type Window = import("ns:native/android/fixture").Window;
	namespace AlertPanel {
		type Initializers = import("ns:native/android/fixture").AlertPanel.Initializers;
	}
	namespace Badge {
		type Initializers = import("ns:native/android/fixture").Badge.Initializers;
	}
	namespace Bounded {
		type Initializers<E = any> = import("ns:native/android/fixture").Bounded.Initializers<E>;
	}
	namespace Cache {
		type Initializers = import("ns:native/android/fixture").Cache.Initializers;
		type Editor = import("ns:native/android/fixture").Cache.Editor;
		namespace Editor {
			type Initializers = import("ns:native/android/fixture").Cache.Editor.Initializers;
		}
	}
	namespace Callbacks {
		type Initializers = import("ns:native/android/fixture").Callbacks.Initializers;
	}
	namespace Circle {
		type Initializers = import("ns:native/android/fixture").Circle.Initializers;
		type Builder = import("ns:native/android/fixture").Circle.Builder;
		namespace Builder {
			type Initializers = import("ns:native/android/fixture").Circle.Builder.Initializers;
		}
	}
	namespace Describers {
		type Initializers = import("ns:native/android/fixture").Describers.Initializers;
		type BaseDescriber = import("ns:native/android/fixture").Describers.BaseDescriber;
		type DayDescriber = import("ns:native/android/fixture").Describers.DayDescriber;
		type Describer = import("ns:native/android/fixture").Describers.Describer;
		type ListDescriber = import("ns:native/android/fixture").Describers.ListDescriber;
		namespace BaseDescriber {
			type Initializers = import("ns:native/android/fixture").Describers.BaseDescriber.Initializers;
		}
		namespace DayDescriber {
			type Initializers = import("ns:native/android/fixture").Describers.DayDescriber.Initializers;
		}
	}
	namespace Factory {
		type Initializers = import("ns:native/android/fixture").Factory.Initializers;
		type Builder = import("ns:native/android/fixture").Factory.Builder;
	}
	namespace Formatter {
		type DefaultImpls = import("ns:native/android/fixture").Formatter.DefaultImpls;
	}
	namespace Interceptor {
		type Companion = import("ns:native/android/fixture").Interceptor.Companion;
	}
	namespace JavaOuter {
		type Initializers = import("ns:native/android/fixture").JavaOuter.Initializers;
		type Inner = import("ns:native/android/fixture").JavaOuter.Inner;
		namespace Inner {
			type Initializers = import("ns:native/android/fixture").JavaOuter.Inner.Initializers;
		}
	}
	namespace KindClash {
		type Initializers = import("ns:native/android/fixture").KindClash.Initializers;
		type CountBase = import("ns:native/android/fixture").KindClash.CountBase;
		type CountField = import("ns:native/android/fixture").KindClash.CountField;
		type LabelBase = import("ns:native/android/fixture").KindClash.LabelBase;
		type LabelMethods = import("ns:native/android/fixture").KindClash.LabelMethods;
		type Level1 = import("ns:native/android/fixture").KindClash.Level1;
		type Level2 = import("ns:native/android/fixture").KindClash.Level2;
		type Level3 = import("ns:native/android/fixture").KindClash.Level3;
		type SizeBase = import("ns:native/android/fixture").KindClash.SizeBase;
		type SizeLeaf = import("ns:native/android/fixture").KindClash.SizeLeaf;
		type TitleHolder = import("ns:native/android/fixture").KindClash.TitleHolder;
		type Titled = import("ns:native/android/fixture").KindClash.Titled;
		type TitledBase = import("ns:native/android/fixture").KindClash.TitledBase;
		type TitledField = import("ns:native/android/fixture").KindClash.TitledField;
		type TitledHolder = import("ns:native/android/fixture").KindClash.TitledHolder;
		namespace CountBase {
			type Initializers = import("ns:native/android/fixture").KindClash.CountBase.Initializers;
		}
		namespace CountField {
			type Initializers = import("ns:native/android/fixture").KindClash.CountField.Initializers;
		}
		namespace LabelBase {
			type Initializers = import("ns:native/android/fixture").KindClash.LabelBase.Initializers;
		}
		namespace LabelMethods {
			type Initializers = import("ns:native/android/fixture").KindClash.LabelMethods.Initializers;
		}
		namespace Level1 {
			type Initializers = import("ns:native/android/fixture").KindClash.Level1.Initializers;
		}
		namespace Level2 {
			type Initializers = import("ns:native/android/fixture").KindClash.Level2.Initializers;
		}
		namespace Level3 {
			type Initializers = import("ns:native/android/fixture").KindClash.Level3.Initializers;
		}
		namespace SizeBase {
			type Initializers = import("ns:native/android/fixture").KindClash.SizeBase.Initializers;
		}
		namespace SizeLeaf {
			type Initializers = import("ns:native/android/fixture").KindClash.SizeLeaf.Initializers;
		}
		namespace TitleHolder {
			type Initializers = import("ns:native/android/fixture").KindClash.TitleHolder.Initializers;
		}
		namespace TitledBase {
			type Initializers = import("ns:native/android/fixture").KindClash.TitledBase.Initializers;
		}
		namespace TitledField {
			type Initializers = import("ns:native/android/fixture").KindClash.TitledField.Initializers;
		}
		namespace TitledHolder {
			type Initializers = import("ns:native/android/fixture").KindClash.TitledHolder.Initializers;
		}
	}
	namespace MediaKind {
		type Companion = import("ns:native/android/fixture").MediaKind.Companion;
	}
	namespace Outer {
		type Initializers = import("ns:native/android/fixture").Outer.Initializers;
		type After = import("ns:native/android/fixture").Outer.After;
		namespace After {
			type Initializers = import("ns:native/android/fixture").Outer.After.Initializers;
		}
		namespace Hidden {
			type Visible = import("ns:native/android/fixture").Outer.Hidden.Visible;
			namespace Visible {
				type Initializers = import("ns:native/android/fixture").Outer.Hidden.Visible.Initializers;
			}
		}
	}
	namespace Overloads {
		type Initializers = import("ns:native/android/fixture").Overloads.Initializers;
		type Handler = import("ns:native/android/fixture").Overloads.Handler;
		type Labeler = import("ns:native/android/fixture").Overloads.Labeler;
		type Listener = import("ns:native/android/fixture").Overloads.Listener;
		type Named = import("ns:native/android/fixture").Overloads.Named;
		type Sizes = import("ns:native/android/fixture").Overloads.Sizes;
		namespace Handler {
			type Initializers = import("ns:native/android/fixture").Overloads.Handler.Initializers;
		}
		namespace Labeler {
			type Initializers = import("ns:native/android/fixture").Overloads.Labeler.Initializers;
		}
		namespace Sizes {
			type Initializers = import("ns:native/android/fixture").Overloads.Sizes.Initializers;
		}
	}
	namespace PackageAliases {
		type Initializers = import("ns:native/android/fixture").PackageAliases.Initializers;
	}
	namespace Panel {
		type Initializers = import("ns:native/android/fixture").Panel.Initializers;
	}
	namespace Session {
		type Key = import("ns:native/android/fixture").Session.Key;
	}
	namespace Settings {
		type Initializers = import("ns:native/android/fixture").Settings.Initializers;
	}
	namespace Shape {
		type Initializers = import("ns:native/android/fixture").Shape.Initializers;
		type Builder = import("ns:native/android/fixture").Shape.Builder;
		namespace Builder {
			type Initializers = import("ns:native/android/fixture").Shape.Builder.Initializers;
		}
	}
	namespace Window {
		type Initializers = import("ns:native/android/fixture").Window.Initializers;
	}
}

