// The module form and its global aliases, used side by side: both spellings name one type.
import { Bounded, Cache, Circle, Interceptor } from "ns:native/android/fixture";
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

// @ts-expect-error a nested class is not a member of its package
import { Editor } from "ns:native/android/fixture";

export { committed, back, error, interceptor, shape, circleBuilder, cacheClass, Editor };
