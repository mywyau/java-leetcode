class TrieNode {
  readonly children = new Map<string, TrieNode>();
  isWord = false;
}

export class Trie {
  private readonly root = new TrieNode();

  insert(word: string): void {
    let node = this.root;
    for (const character of word) {
      let child = node.children.get(character);
      if (child === undefined) {
        child = new TrieNode();
        node.children.set(character, child);
      }
      node = child;
    }
    node.isWord = true;
  }

  search(word: string): boolean {
    return this.find(word)?.isWord ?? false;
  }

  startsWith(prefix: string): boolean {
    return this.find(prefix) !== undefined;
  }

  private find(prefix: string): TrieNode | undefined {
    let node = this.root;
    for (const character of prefix) {
      const child = node.children.get(character);
      if (child === undefined) {
        return undefined;
      }
      node = child;
    }
    return node;
  }
}
