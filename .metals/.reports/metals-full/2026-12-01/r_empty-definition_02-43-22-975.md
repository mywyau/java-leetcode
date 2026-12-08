error id: file://<WORKSPACE>/leetcode-practice/attempts/valid-anagram/1/Solution.java:java/lang/String#length().
file://<WORKSPACE>/leetcode-practice/attempts/valid-anagram/1/Solution.java
empty definition using pc, found symbol in pc: java/lang/String#length().
empty definition using semanticdb
empty definition using fallback
non-local guesses:

offset: 225
uri: file://<WORKSPACE>/leetcode-practice/attempts/valid-anagram/1/Solution.java
text:
```scala
import java.util.Map

class Solution {

    public boolean isAnagram(String s, String t) {

        // Anagrams use every letter. Different lengths mean at least one letter would be left over.
        if (s.length() != t.leng@@th())
            return false;

        // Each key is a letter from s. Its value is how many copies we still need to match.
        java.util.Map<Character, Integer> counts = new java.util.HashMap<>();

        // Read this as “for each character c in s”. For "aab", c takes the values 'a', 'a', then 'b'.
        for (char c : s.toCharArray())
            // A new letter starts at 1. For a repeat, Integer::sum adds 1 to the old count.
            // After "aab", the map holds a=2 and b=1.
            counts.merge(c, 1, Integer::sum);

        // Use one stored copy for each letter in t. If t is "aba", the first a takes a=2 down to a=1.
        for (char c : t.toCharArray()) {

            // get returns null when the key is missing. Integer lets us keep that possible null value.
            Integer count = counts.get(c);

            // This letter was absent from s, or an earlier letter in t already used its last copy.
            if (count == null) {
                return false;
            }

            if (count == 1) {
                // We just matched the last copy, so this letter can leave the map.
                counts.remove(c);
            } else {
                // More copies remain. Store how many are left after this match.
                counts.put(c, count - 1);
            }
        }
        // An empty map means every copy was matched, including repeated letters.
        return counts.isEmpty();
    }
}

```


#### Short summary: 

empty definition using pc, found symbol in pc: java/lang/String#length().