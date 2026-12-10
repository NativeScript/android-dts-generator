package fixture;

import java.util.List;

// Skips two internal superclasses on the way to Pool.
public class SegmentPool extends LockedPool {
    public Segment take() {
        return null;
    }

    public List<Segment> all() {
        return null;
    }
}

class IntBox extends InternalBox<Integer> {
}

// Implements Disposable in place of the internal Handle.
class HandleImpl implements Handle {
    public void dispose() {
    }

    public int handle() {
        return 0;
    }
}

// Extends Disposable in place of the internal Handle.
interface JavaHandle extends Handle {
}
