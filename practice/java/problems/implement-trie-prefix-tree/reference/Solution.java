import java.util.HashMap;
import java.util.Map;

class Trie {
    private final Node root = new Node();

    private static class Node {
        final Map<Character, Node> children = new HashMap<>();
        boolean isWord;
    }

    public void insert(String word) {
        Node node = root;
        for (int index = 0; index < word.length(); index++) {
            node = node.children.computeIfAbsent(word.charAt(index), key -> new Node());
        }
        node.isWord = true;
    }

    public boolean search(String word) {
        Node node = find(word);
        return node != null && node.isWord;
    }

    public boolean startsWith(String prefix) {
        return find(prefix) != null;
    }

    private Node find(String prefix) {
        Node node = root;
        for (int index = 0; index < prefix.length(); index++) {
            node = node.children.get(prefix.charAt(index));
            if (node == null) {
                return null;
            }
        }
        return node;
    }
}
