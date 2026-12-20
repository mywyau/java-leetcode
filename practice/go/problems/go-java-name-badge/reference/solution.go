package exercise

type NameBadge struct {
	name string
}

func NewNameBadge(name string) *NameBadge {
	return &NameBadge{name: name}
}

func (badge *NameBadge) Greeting() string {
	return "Hi, I'm " + badge.name
}
