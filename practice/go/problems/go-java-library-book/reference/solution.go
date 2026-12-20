package exercise

type LibraryBook struct {
	available bool
}

func NewLibraryBook() *LibraryBook {
	return &LibraryBook{available: true}
}

func (book *LibraryBook) IsAvailable() bool {
	return book.available
}

func (book *LibraryBook) Borrow() bool {
	if !book.available {
		return false
	}
	book.available = false
	return true
}

func (book *LibraryBook) GiveBack() {
	book.available = true
}
