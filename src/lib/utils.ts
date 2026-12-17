import { createCn } from "cn/config"

/**
 * `cn` configuré pour les styles de texte du thème (`text-h1`, `text-body-l`…) :
 * sans ça, ils seraient pris pour des couleurs et supprimés au profit de `text-ui-1`.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "h1",
            "h2",
            "h3",
            "h4",
            "display",
            "body-s",
            "body-m",
            "body-m-bold",
            "body-l",
            "body-l-secondary",
            "accent-serif",
          ],
        },
      ],
    },
  },
})
