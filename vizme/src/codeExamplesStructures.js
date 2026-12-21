export const codeExamplesStructures = {
  'linked-lists': {
    main: {
      name: 'Reverse a linked list',
      summary: 'Save the next item, turn the link around, and move forward.',
      code: {
        cpp: `struct ListNode { int val; ListNode* next = nullptr; };\n\nListNode* reverseList(ListNode* head) {\n  ListNode* previous = nullptr;\n  while (head != nullptr) {\n    ListNode* next = head->next;\n    head->next = previous;\n    previous = head;\n    head = next;\n  }\n  return previous;\n}`,
        python: `from __future__ import annotations\n\nclass ListNode:\n    def __init__(self, val: int, next: ListNode | None = None):\n        self.val = val\n        self.next = next\n\ndef reverse_list(head: ListNode | None) -> ListNode | None:\n    previous = None\n    while head is not None:\n        next_node = head.next\n        head.next = previous\n        previous = head\n        head = next_node\n    return previous`,
        typescript: `class ListNode {\n  constructor(public val: number, public next: ListNode | null = null) {}\n}\nfunction reverseList(head: ListNode | null): ListNode | null {\n  let previous: ListNode | null = null;\n  while (head !== null) {\n    const next: ListNode | null = head.next;\n    head.next = previous;\n    previous = head;\n    head = next;\n  }\n  return previous;\n}`,
      },
    },
  },
  trees: {
    main: {
      name: 'Maximum depth of a binary tree',
      summary: 'Find each side’s depth; take the larger and add one.',
      code: {
        cpp: `#include <algorithm>\n\nstruct TreeNode { int val; TreeNode* left = nullptr; TreeNode* right = nullptr; };\n\nint maxDepth(const TreeNode* root) {\n  if (root == nullptr) return 0;\n  return 1 + std::max(maxDepth(root->left), maxDepth(root->right));\n}`,
        python: `from __future__ import annotations\n\nclass TreeNode:\n    def __init__(self, val: int, left: TreeNode | None = None,\n                 right: TreeNode | None = None):\n        self.val, self.left, self.right = val, left, right\n\ndef max_depth(root: TreeNode | None) -> int:\n    if root is None:\n        return 0\n    return 1 + max(max_depth(root.left), max_depth(root.right))`,
        typescript: `class TreeNode {\n  constructor(public val: number, public left: TreeNode | null = null,\n              public right: TreeNode | null = null) {}\n}\nfunction maxDepth(root: TreeNode | null): number {\n  if (root === null) return 0;\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}`,
      },
    },
  },
};
