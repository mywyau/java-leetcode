package exercise

import "testing"

func TestValidPorts(t *testing.T) {
	for _, tc := range []struct {
		text string
		want int
	}{
		{"  8080 ", 8080}, {"00443", 443}, {"65535", 65535}, {"1", 1}, {"\t42\n", 42},
	} {
		if got := parsePort(tc.text, 3000); got != tc.want {
			t.Fatalf("parsePort(%q, 3000) = %d, want %d", tc.text, got, tc.want)
		}
	}
}

func TestInvalidPortsUseFallback(t *testing.T) {
	for _, text := range []string{"", " ", "oops", "0", "65536", "9999999999999999999", "-1", "+80", "1_000", "8.5", "８０"} {
		if got := parsePort(text, 3000); got != 3000 {
			t.Fatalf("parsePort(%q, 3000) = %d, want 3000", text, got)
		}
	}
	expect(t, 5173, parsePort("invalid", 5173))
}
