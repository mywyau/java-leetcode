import java.util.List;

class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Codec codec = new Codec();
        List<String> words = list("", "3#a", "#", "");
        expect(words, new Codec().decode(codec.encode(words)));
        expect(list(), new Codec().decode(codec.encode(list())));
    }
}
