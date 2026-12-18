class Checks extends PracticeChecks {
    public static void main(String[] args) {
        NameBadge jo = new NameBadge("Jo");
        NameBadge li = new NameBadge("Li");
        expect("Hi, I'm Jo", jo.greeting());
        expect("Hi, I'm Li", li.greeting());
        expect("Hi, I'm Jo", jo.greeting());
    }
}
