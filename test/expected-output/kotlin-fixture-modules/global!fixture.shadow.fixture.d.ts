/* eslint-disable */
/// <reference path="./ns!fixture.shadow.fixture.d.ts" />

declare namespace fixture.shadow.fixture {
	const Echo: typeof import("ns:native/android/fixture.shadow.fixture").Echo;
	type Echo = import("ns:native/android/fixture.shadow.fixture").Echo;
	const Ellipse: typeof import("ns:native/android/fixture.shadow.fixture").Ellipse;
	type Ellipse = import("ns:native/android/fixture.shadow.fixture").Ellipse;
	namespace Echo {
		type Initializers = import("ns:native/android/fixture.shadow.fixture").Echo.Initializers;
	}
	namespace Ellipse {
		type Initializers = import("ns:native/android/fixture.shadow.fixture").Ellipse.Initializers;
		type Builder = import("ns:native/android/fixture.shadow.fixture").Ellipse.Builder;
		namespace Builder {
			type Initializers = import("ns:native/android/fixture.shadow.fixture").Ellipse.Builder.Initializers;
		}
	}
}

