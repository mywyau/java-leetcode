#!/usr/bin/env bash
set -eu

question=0
correct=0

ask() {
    local title=$1 body=$2 answer=$3 explanation=$4 choice
    question=$((question + 1))
    printf '\n%d. %s\n\n%s\n' "$question" "$title" "$body"
    while true; do
        printf '\nYour answer (A-D, or Q to quit): '
        if ! IFS= read -r choice; then printf '\n'; exit 0; fi
        case "$choice" in
            [Qq]) exit 0 ;;
            [Aa]) choice=A ;;
            [Bb]) choice=B ;;
            [Cc]) choice=C ;;
            [Dd]) choice=D ;;
            *) echo 'Enter one letter from A to D.'; continue ;;
        esac
        break
    done

    if [[ $choice == "$answer" ]]; then
        correct=$((correct + 1))
        echo 'Correct!'
    else
        printf 'The answer is %s.\n' "$answer"
    fi
    printf '%s\n' "$explanation"
}

cat <<'INTRO'
Big O practice

Big O describes how work grows as the input gets larger. Choose the tightest
bound offered. For each snippet, try naming what repeats before you answer.
Assume array access and arithmetic each take constant time.

O(1) means constant work, O(n) means work proportional to input size,
and O(n²) means work proportional to the square of the input size.
INTRO

ask 'Read one score' 'The array has n scores and is nonempty.

    int firstScore(int[] scores) {
        return scores[0];
    }

How does the running time grow?
A) O(1)      B) O(log n)      C) O(n)      D) O(n²)' A \
'O(1). With 10 scores or 10,000 scores, the method reads one array cell.'

ask 'Total the scores' 'The array has n scores.

    int total(int[] scores) {
        int sum = 0;
        for (int score : scores) {
            sum += score;
        }
        return sum;
    }

What is the running time?
A) O(n²)      B) O(1)      C) O(n)      D) O(log n)' C \
'O(n). Each score causes one addition. Doubling the number of scores doubles the number of additions.'

ask 'Scan the same array twice' 'Both loops read the same n scores. Assume n is at least 1.

    int range(int[] scores) {
        int low = scores[0];
        int high = scores[0];
        for (int score : scores) {
            low = Math.min(low, score);
        }
        for (int score : scores) {
            high = Math.max(high, score);
        }
        return high - low;
    }

What is the running time of the whole method?
A) O(1)      B) O(n²)      C) O(log n)      D) O(n)' D \
'O(n). The first pass visits n scores and the second visits n more. For n = 4 that is 8 visits. The constant factor 2 drops out of O(2n).'

ask 'Keep halving' 'Here n is the positive starting value of remaining.

    int rounds(int remaining) {
        int count = 0;
        while (remaining > 1) {
            remaining /= 2;
            count++;
        }
        return count;
    }

What is the running time as n grows?
A) O(n)      B) O(log n)      C) O(1)      D) O(n²)' B \
'O(log n). Starting at 8 takes three divisions: 8 → 4 → 2 → 1. Starting at 16 takes four. Doubling the input adds just one round.'

ask 'Compare every pair' 'There are n names, represented by integer IDs.

    long countMatchingPairs(int[] ids) {
        long matches = 0;
        for (int i = 0; i < ids.length; i++) {
            for (int j = i + 1; j < ids.length; j++) {
                if (ids[i] == ids[j]) matches++;
            }
        }
        return matches;
    }

The inner loop gets shorter on each pass. What is the running time?
A) O(n²)      B) O(n)      C) O(n log n)      D) O(1)' A \
'O(n²). Four IDs give 3 + 2 + 1 = 6 comparisons. For n IDs the count is n(n − 1)/2. Its fastest-growing term is quadratic, even when no IDs match.'

ask 'Track two input sizes' 'The morning shift has n scores and the evening shift has m.
The two shifts can have very different sizes.

    int shiftTotal(int[] morning, int[] evening) {
        int sum = 0;
        for (int score : morning) sum += score;
        for (int score : evening) sum += score;
        return sum;
    }

Which bound accounts for both inputs?
A) O(n × m)      B) O(n)      C) O(n + m)      D) O(m)' C \
'O(n + m). With 3 morning scores and 100 evening scores, there are 103 additions. Either shift can grow independently.'

ask 'Analyse your Two Sum pointers' 'The sorted array has n numbers, and exactly one pair works.

    int left = 0;
    int right = numbers.length - 1;
    while (left < right) {
        long sum = (long) numbers[left] + numbers[right];
        if (sum == target) return new int[] {left + 1, right + 1};
        if (sum < target) left++;
        else right--;
    }

What are the best-case and worst-case running times, in that order?
A) O(n), O(n)       B) O(1), O(log n)
C) O(n), O(n²)      D) O(1), O(n)' D \
'Best O(1), worst O(n). The endpoints might match immediately. Each miss shrinks the gap by one. With [1, 2, 3, 4, 5] and target 9, you check four pairs before reaching 4 + 5.'

ask 'Spot the extra space' 'The input string has n characters. This method checks an exact palindrome.

    boolean mirrored(String s) {
        char[] letters = s.toCharArray();
        int left = 0;
        int right = letters.length - 1;
        while (left < right) {
            if (letters[left] != letters[right]) return false;
            left++;
            right--;
        }
        return true;
    }

How much EXTRA memory does the method use, excluding the input string?
A) O(1)      B) O(n)      C) O(log n)      D) O(n²)' B \
'O(n) extra space. The two indices take constant space, but toCharArray() creates an array with n characters. Reading s.charAt(left) and s.charAt(right) directly would let the method use O(1) extra space.'

ask 'Combine a loop and a search' 'Both arrays have length n. The IDs are sorted. Each call to binarySearch
halves the remaining search range until it finds the ID or runs out.

    int countFound(int[] sortedIds, int[] requests) {
        int found = 0;
        for (int id : requests) {
            if (java.util.Arrays.binarySearch(sortedIds, id) >= 0) found++;
        }
        return found;
    }

What is the worst-case running time for the whole method?
A) O(n + log n)      B) O(n²)      C) O(n log n)      D) O(log n)' C \
'O(n log n). Every one of the n requests can require a full binary search. The logarithmic search cost is paid inside each iteration, so multiply n by log n.'

printf '\nYou answered %d of %d correctly.\n' "$correct" "$question"
