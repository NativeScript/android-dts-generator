// The module form and its global aliases, used side by side: both spellings name one type.
import { Badge, Bounded, Cache, Circle, Greeting, Interceptor, Ranker, StrictRanker } from "ns:native/android/fixture";
import type { NativeModules } from "ns:native";

const editor: Cache.Editor = new Cache.Editor(new Cache(), "key", null);
const committed: boolean = editor.commit();
const viaGlobal: fixture.Cache.Editor = editor;
const back: Cache.Editor = viaGlobal;

const bounded = new Bounded<string>("error");
const error: string = bounded.getError();

class Upper extends fixture.Interceptor {
    intercept(value: string): string {
        return value.toUpperCase();
    }
}
const interceptor: Interceptor = new Upper();

// Circle extends a Circle$base constant, since its Builder shadows Shape.Builder.
const shape: fixture.Shape = new Circle();
const builder: fixture.Circle.Builder = new fixture.Circle.Builder().radius(1);
const circleBuilder: Circle.Builder = builder;

type FixtureModule = NativeModules["ns:native/android/fixture"];
const cacheClass: FixtureModule["Cache"] = Cache;

// An implementation object needs only the abstract methods, and fails without any one of them.
const ranker = new Ranker<string>({ rank: (value: string) => value.length });
// @ts-expect-error rank is abstract
new Ranker<string>({ reversed: () => ranker });

const scored = new fixture.ScoredRanker<string>({ rank: () => 0, score: () => 1 });
// @ts-expect-error score is abstract
new fixture.ScoredRanker<string>({ rank: () => 0 });

const strict = new StrictRanker<string>({ rank: () => 0, reversed: () => ranker });
// @ts-expect-error StrictRanker redeclares the default reversed() as abstract
new StrictRanker<string>({ rank: () => 0 });

const greeting = new Greeting({ name: () => "world" });
// @ts-expect-error name is abstract
new Greeting({ get: () => "hello" });

const formatter = new fixture.Formatter({ format: (value: string) => value });
// @ts-expect-error format is abstract
new fixture.Formatter({ prefix: () => "" });

// A class takes its Java constructors' arguments or the options object a native subclass's
// constructor receives, and nothing else.
type Equals<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
const badge = new Badge("new");
const counted = new fixture.Badge("new", 3);
// @ts-expect-error a number is neither a label nor an options object
new Badge(5);
// @ts-expect-error an unrelated object is not an options object
new Badge({ foo: 1 });
const badgeInitializers: Equals<fixture.Badge.Initializers, [label: string] | [label: string, count: number]> = true;
const boundedInitializers: Equals<Bounded.Initializers<string>, [error: string]> = true;
const rawBoundedInitializers: Equals<fixture.Bounded.Initializers, [error: any]> = true;
class NativeBadge extends Badge {}
const nativeBadge: abstract new (options: androidNative.ClassOptions<Badge.Initializers>) => Badge = NativeBadge;
declare const options: androidNative.ClassOptions<any>;
// @ts-expect-error an interface takes an implementation object, not an options object
new Ranker<string>(options);

// @ts-expect-error a nested class is not a member of its package
import { Editor } from "ns:native/android/fixture";

export { committed, back, error, interceptor, shape, circleBuilder, cacheClass, Editor, ranker, scored, strict, greeting, formatter, badge, counted, badgeInitializers, boundedInitializers, rawBoundedInitializers, nativeBadge };
