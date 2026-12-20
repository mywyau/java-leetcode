class NameBadge {
    private final String name;

    public NameBadge(String name) {
        this.name = name;
    }

    public String greeting() {
        return "Hi, I'm " + name;
    }
}
