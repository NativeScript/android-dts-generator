package fixture

// Kotlin internal classes are left out of the output, but public declarations still reach them:
// internal constructors and @JvmField fields keep their JVM visibility, and Java code sees every
// internal class as public (see SegmentPool.java).
internal class Segment

class Buffer internal constructor(@JvmField internal val head: Segment?) {
    @JvmField
    internal var segments: List<Segment> = emptyList()
}

open class Pool {
    fun size(): Int = 0
}

internal open class SharedPool : Pool() {
    fun share(): Int = 1
}

internal open class LockedPool : SharedPool()

open class Box<T>

internal open class InternalBox<T> : Box<T>()

interface Disposable {
    fun dispose()
}

internal interface Handle : Disposable {
    fun handle(): Int
}

// Its companion is written although the class is not.
internal class Registry {
    companion object {
        fun create(): Registry = Registry()
    }
}
