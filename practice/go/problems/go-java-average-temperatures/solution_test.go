package exercise

import "testing"

func TestEmptyFractionalNegativeAndLargeReadings(t *testing.T) {
	near(t, float64(0.0), average([]float64{}))
	near(t, float64(19.25), average([]float64{18.25, 19.5, 20.0}))
	near(t, float64(-0.375), average([]float64{-1.5, 0.75}))
	near(t, float64(0.5), average([]float64{0.0, 1.0}))
	near(t, float64(1.0), average([]float64{1.0}))
	near(t, float64(3e+38), average([]float64{3e+38, 3e+38}))
}
