import { visit } from 'unist-util-visit';

function imagePath(url) {
  // Keep absolute paths, external URLs and fragments intact.
  if (!url || /^(?:[a-z][\w+.-]*:|\/|#)/i.test(url)) return url;
  const path = url.replace(/^\.\//, '');
  return path.includes('/') ? `/posts/${path}` : `/posts/images/${path}`;
}

export function remarkImageCaption() {
  return (tree) => {
    // Obsidian embeds are plain text to remark. Leave code and non-image links alone.
    visit(tree, 'text', (node, index, parent) => {
      const embeds = /!\[\[([^|\]\n]+\.(?:png|jpe?g|gif|webp|svg|avif))(?:\|([^\]\n]*))?\]\]/gi;
      const parts = [];
      let offset = 0;
      for (const match of node.value.matchAll(embeds)) {
        if (match.index > offset) {
          parts.push({ type: 'text', value: node.value.slice(offset, match.index) });
        }
        const [, url, label = ''] = match;
        const size = label.match(/^(\d+)(?:x(\d+))?$/);
        const image = { type: 'image', url, alt: size ? '' : label };
        if (size) image.data = { hProperties: { width: size[1], height: size[2] } };
        parts.push(image);
        offset = match.index + match[0].length;
      }
      if (!parts.length) return;
      if (offset < node.value.length) parts.push({ type: 'text', value: node.value.slice(offset) });
      parent.children.splice(index, 1, ...parts);
      return index + parts.length;
    });

    visit(tree, 'image', (image) => {
      image.url = imagePath(image.url);
    });

    visit(tree, 'paragraph', (node) => {
      const [image] = node.children;
      if (node.children.length !== 1 || image.type !== 'image') return;
      const caption = image.title || image.alt;
      if (!caption) return;

      // Keep the original image node so URLs and caption text are escaped normally.
      node.data = { hName: 'figure' };
      node.children.push({
        type: 'caption',
        data: { hName: 'figcaption', hProperties: { className: ['caption'] } },
        children: [{ type: 'text', value: caption }],
      });
    });
  };
}
