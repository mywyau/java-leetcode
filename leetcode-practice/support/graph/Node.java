import java.util.ArrayList;
import java.util.List;

class Node {
    int val;
    List<Node> neighbors;

    Node() { this(0); }
    Node(int val) { this(val, new ArrayList<>()); }
    Node(int val, ArrayList<Node> neighbors) {
        this.val = val;
        this.neighbors = neighbors;
    }
}
