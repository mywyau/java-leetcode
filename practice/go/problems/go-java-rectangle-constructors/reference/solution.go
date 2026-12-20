package exercise

type Rectangle struct {
	width  int
	height int
}

func NewRectangle(width, height int) *Rectangle {
	return &Rectangle{width: width, height: height}
}

func NewSquare(side int) *Rectangle {
	return NewRectangle(side, side)
}

func (rectangle *Rectangle) Area() int {
	return rectangle.width * rectangle.height
}
