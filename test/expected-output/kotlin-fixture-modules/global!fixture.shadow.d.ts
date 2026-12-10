/* eslint-disable */
/// <reference path="./ns!fixture.shadow.d.ts" />

declare namespace fixture.shadow {
	const Holder: typeof import("ns:native/android/fixture.shadow").Holder;
	type Holder = import("ns:native/android/fixture.shadow").Holder;
	const Sibling: typeof import("ns:native/android/fixture.shadow").Sibling;
	type Sibling = import("ns:native/android/fixture.shadow").Sibling;
	namespace Holder {
		type Initializers = import("ns:native/android/fixture.shadow").Holder.Initializers;
		type Upper = import("ns:native/android/fixture.shadow").Holder.Upper;
		namespace Upper {
			type Initializers = import("ns:native/android/fixture.shadow").Holder.Upper.Initializers;
		}
	}
	namespace Sibling {
		type Initializers = import("ns:native/android/fixture.shadow").Sibling.Initializers;
	}
}

