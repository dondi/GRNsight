export const exportSVG = svgElement => {
  if (!svgElement) {
    throw new Error("SVG element not found.");
  }

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svgElement);

  const blob = new Blob([svgString], {
    type: "image/svg+xml;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);

  const downloadLink = document.createElement("a");
  downloadLink.href = url;
  downloadLink.download = "grnsight-network.svg";
  downloadLink.click();

  URL.revokeObjectURL(url);
};
