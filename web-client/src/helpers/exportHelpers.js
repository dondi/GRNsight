import { jsPDF } from "jspdf";
import { Canvg } from "canvg";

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

import { saveSvgAsPng } from "save-svg-as-png";

export const exportPNG = async svgElement => {
  if (!svgElement) {
    throw new Error("SVG element not found.");
  }

  await saveSvgAsPng(svgElement, "grnsight-network.png", {
    backgroundColor: "white",
    scale: 2,
  });
};

export const exportPDF = async svgElement => {
  if (!svgElement) {
    throw new Error("SVG element not found.");
  }

  const width = svgElement.clientWidth;
  const height = svgElement.clientHeight;

  if (!width || !height) {
    throw new Error("SVG has invalid dimensions.");
  }

  const canvas = document.createElement("canvas");
  const scale = 2;
  canvas.width = width * scale;
  canvas.height = height * scale;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Could not create canvas context.");
  }

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.scale(scale, scale);

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svgElement);

  const renderer = await Canvg.fromString(context, svgString);
  await renderer.render();

  const imageData = canvas.toDataURL("image/png");

  const orientation = width > height ? "landscape" : "portrait";

  const pdf = new jsPDF({
    orientation,
    unit: "px",
    format: [width, height],
    hotfixes: ["px_scaling"],
  });

  pdf.addImage(imageData, "PNG", 0, 0, width, height);
  pdf.save("grnsight-network.pdf");
};

export const printGraph = svgElement => {
  if (!svgElement) {
    throw new Error("SVG element not found.");
  }

  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    throw new Error("Print window was blocked. Please allow pop-ups.");
  }

  const svgClone = svgElement.cloneNode(true);

  svgClone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  svgClone.style.maxWidth = "100%";
  svgClone.style.height = "auto";

  printWindow.document.open();
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>GRNsight Network</title>
        <style>
          @page {
            size: auto;
            margin: 10mm;
          }

          body {
            margin: 0;
            padding: 0;
          }

          svg {
            display: block;
            width: 100%;
            height: auto;
            max-width: 100%;
            max-height: 95vh;
            object-fit: contain;
          }
        </style>
      </head>
      <body>
        ${svgClone.outerHTML}
      </body>
    </html>
  `);
  printWindow.document.close();

  printWindow.addEventListener("load", () => {
    printWindow.focus();
    printWindow.print();
  });
};
