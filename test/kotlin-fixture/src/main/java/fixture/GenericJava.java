package fixture;

// TypeScript constructors take no type parameters, so this one is always written erased.
public class GenericJava {
    public <T extends Number> GenericJava(T value) {
    }

    public <T extends Number> T pick(T value) {
        return value;
    }
}
