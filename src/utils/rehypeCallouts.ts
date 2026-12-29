interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

const CALLOUT_LABELS: Record<string, string> = {
  note: 'NOTE',
  tip: 'TIP',
  important: 'IMPORTANT',
  warning: 'WARNING',
  caution: 'CAUTION',
};

const CALLOUT_RE = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:[ \t]*\r?\n|[ \t]+|$)/i;

function transformNode(node: HastNode): void {
  if (!node.children || node.children.length === 0) return;

  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child.type === 'element' && child.tagName === 'blockquote' && child.children) {
      const firstParaIdx = child.children.findIndex(
        (c) => c.type === 'element' && c.tagName === 'p' && c.children && c.children.length > 0
      );

      if (firstParaIdx !== -1) {
        const para = child.children[firstParaIdx];
        const firstInline = para.children?.[0];
        if (firstInline && firstInline.type === 'text' && typeof firstInline.value === 'string') {
          const match = firstInline.value.match(CALLOUT_RE);
          if (match) {
            const type = match[1].toLowerCase();
            const label = CALLOUT_LABELS[type] ?? match[1].toUpperCase();
            const remaining = firstInline.value.slice(match[0].length);

            if (remaining.length > 0) {
              firstInline.value = remaining;
            } else {
              para.children?.shift();
              // Strip leading <br> produced by Markdown soft/hard line break right after [!TYPE]
              const nextInline = para.children?.[0];
              if (nextInline && nextInline.type === 'element' && nextInline.tagName === 'br') {
                para.children?.shift();
              }
            }

            if (para.children && para.children.length === 0) {
              child.children.splice(firstParaIdx, 1);
            }

            const titleNode: HastNode = {
              type: 'element',
              tagName: 'p',
              properties: { className: ['callout-title'] },
              children: [
                {
                  type: 'element',
                  tagName: 'span',
                  properties: { className: ['callout-badge'] },
                  children: [{ type: 'text', value: label }],
                },
              ],
            };

            child.tagName = 'div';
            child.properties = {
              ...(child.properties ?? {}),
              className: ['callout', `callout-${type}`],
            };
            child.children.unshift(titleNode);
          }
        }
      }
    }

    transformNode(child);
  }
}

export default function rehypeCallouts() {
  return (tree: HastNode) => {
    transformNode(tree);
  };
}
