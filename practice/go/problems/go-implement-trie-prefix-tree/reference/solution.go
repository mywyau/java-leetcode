package exercise

type Trie struct {
	root trieNode
}

type trieNode struct {
	children map[rune]*trieNode
	isWord   bool
}

func NewTrie() *Trie {
	return &Trie{}
}

func (trie *Trie) Insert(word string) {
	node := &trie.root
	for _, character := range word {
		if node.children == nil {
			node.children = make(map[rune]*trieNode)
		}
		child := node.children[character]
		if child == nil {
			child = &trieNode{}
			node.children[character] = child
		}
		node = child
	}
	node.isWord = true
}

func (trie *Trie) Search(word string) bool {
	node := trie.find(word)
	return node != nil && node.isWord
}

func (trie *Trie) StartsWith(prefix string) bool {
	return trie.find(prefix) != nil
}

func (trie *Trie) find(prefix string) *trieNode {
	node := &trie.root
	for _, character := range prefix {
		node = node.children[character]
		if node == nil {
			return nil
		}
	}
	return node
}
