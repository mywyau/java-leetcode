package exercise

import "testing"

func TestAcceptsValidNesting(t *testing.T) {
	expect(t, true, hasValidNesting([]string{"<a>", "<b>", "</b>", "</a>", "<a>", "</a>"}))
	expect(t, true, hasValidNesting([]string{"<note>", "<note>", "</note>", "</note>"}))
	expect(t, true, hasValidNesting([]string{}))
}

func TestRejectsIncorrectNestingAndUnmatchedTags(t *testing.T) {
	expect(t, false, hasValidNesting([]string{"<a>", "<b>", "</a>", "</b>"}))
	expect(t, false, hasValidNesting([]string{"</a>"}))
	expect(t, false, hasValidNesting([]string{"<a>"}))
}
