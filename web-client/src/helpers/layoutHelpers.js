import { getNodeWidth } from "./graphHelpers";
import { GRID_MARGIN, NODE_HEIGHT } from "./constants";

export function getGridPositions(genes, width, height) {
  if (genes.length == 0) return [];

  const innerWidth = width - 2 * GRID_MARGIN;
  const innerHeight = height - 2 * GRID_MARGIN;
  const sorted = [...genes].sort((a, b) => a.name.localeCompare(b.name));

  const columns = Math.ceil(Math.sqrt((sorted.length * innerWidth) / innerHeight));
  const rows = Math.ceil(sorted.length / columns);
  const cellWidth = innerWidth / columns;
  const cellHeight = innerHeight / rows;

  return sorted.map((gene, index) => ({
    gene,
    x: GRID_MARGIN + (index % columns) * cellWidth + (cellWidth - getNodeWidth(gene)) / 2,
    y: GRID_MARGIN + Math.floor(index / columns) * cellHeight + (cellHeight - NODE_HEIGHT) / 2,
  }));
}

export function pinNodesToGrid(genes, width, height) {
  getGridPositions(genes, width, height).forEach(({ gene, x, y }) => {
    gene.fx = x;
    gene.fy = y;
  });
}

export function releaseNodePins(genes) {
  genes.forEach(gene => {
    gene.fx = null;
    gene.fy = null;
  });
}
