import { pct } from "./parents";
import type { LitterPdfData } from "./types";

// The page is drawn as a picture, because the standard PDF fonts have no letters such as kᵇʳ
const PAGE = { width: 1654, height: 2339 }; // A4 at 200 dots per inch
const A4_POINTS = "595.28 841.89";
const MARGIN = 120;
const FONT = '"Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif';
const DOG_RATIO = 468 / 800;
const COLORS = { text: "#1a1b1e", dimmed: "#5c636a", line: "#ced4da", bar: "#228be6", barBack: "#e9ecef" };

async function dataUrl(url: string): Promise<string> {
  const blob = await (await fetch(url)).blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/** Turns a dog from the page into a picture. The brindle texture has to be inside it, or browsers leave it out. */
async function dogPicture(dog: SVGSVGElement): Promise<HTMLImageElement> {
  const copy = dog.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("width", "800");
  copy.setAttribute("height", "468");
  await Promise.all([...copy.querySelectorAll("image")].map(async image => {
    image.setAttribute("href", await dataUrl(image.href.baseVal));
  }));
  const picture = new Image();
  picture.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
  await picture.decode();
  return picture;
}

async function drawPage(data: LitterPdfData): Promise<HTMLCanvasElement> {
  const canvas = document.createElement("canvas");
  canvas.width = PAGE.width;
  canvas.height = PAGE.height;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("The browser cannot draw the page.");
  g.fillStyle = "#fff";
  g.fillRect(0, 0, PAGE.width, PAGE.height);
  g.textBaseline = "top";

  const right = PAGE.width - MARGIN;
  /** Writes text in lines that fit the width, and returns where the next text can start. */
  const write = (text: string, x: number, y: number, width: number, size: number, { bold = false, dimmed = false } = {}) => {
    g.font = `${bold ? 600 : 400} ${size}px ${FONT}`;
    g.fillStyle = dimmed ? COLORS.dimmed : COLORS.text;
    let line = "";
    for (const word of text.split(" ")) {
      const longer = line ? `${line} ${word}` : word;
      if (line && g.measureText(longer).width > width) {
        g.fillText(line, x, y);
        y += size * 1.4;
        line = word;
      } else line = longer;
    }
    g.fillText(line, x, y);
    return y + size * 1.4;
  };
  const drawDog = async (dog: SVGSVGElement | null, x: number, y: number, width: number) => {
    if (dog) g.drawImage(await dogPicture(dog), x, y, width, width * DOG_RATIO);
  };

  let y = write("AmStaff litter: predicted puppy colors", MARGIN, 100, right - MARGIN, 52, { bold: true });
  y = write(`eltorovaliente.com/calculator, ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`,
    MARGIN, y, right - MARGIN, 28, { dimmed: true }) + 40;

  const column = (right - MARGIN - 60) / 2;
  const bottoms = [];
  for (const [i, { title, lines, dog }] of data.parents.entries()) {
    const x = MARGIN + i * (column + 60);
    let top = write(title, x, y, column, 36, { bold: true }) + 10;
    if (data.parents.some(parent => parent.dog)) {
      await drawDog(dog, x, top, 400);
      top += 400 * DOG_RATIO + 20;
    }
    for (const text of lines) top = write(text, x, top, column, 26);
    bottoms.push(top);
  }
  y = Math.max(...bottoms) + 30;
  g.fillStyle = COLORS.line;
  g.fillRect(MARGIN, y, right - MARGIN, 2);
  y = write("Puppy colors", MARGIN, y + 34, right - MARGIN, 36, { bold: true }) + 12;

  // The texts under the list are measured first, so that a long list gets lower rows instead of running off the page
  const texts = (top: number) => {
    if (data.tests.length) {
      top = write("Which DNA tests would help most?", MARGIN, top, right - MARGIN, 30, { bold: true }) + 6;
      for (const test of data.tests) top = write(test, MARGIN, top, right - MARGIN, 24) + 6;
      top += 16;
    }
    for (const note of data.notes) top = write(note, MARGIN, top, right - MARGIN, 22, { dimmed: true }) + 8;
    return top;
  };
  const textHeight = texts(PAGE.height) - PAGE.height; // below the edge, so nothing is seen
  const row = Math.min(100, (PAGE.height - 90 - textHeight - 30 - y) / data.puppies.length);
  for (const { name, p, dog } of data.puppies) {
    const dogWidth = (row - 8) / DOG_RATIO;
    const x = MARGIN + 180;
    const size = Math.min(28, row * 0.42);
    await drawDog(dog, MARGIN, y, dogWidth);
    write(name, x, y + row * 0.12, right - x - 140, size);
    g.textAlign = "right";
    write(pct(p), right, y + row * 0.12, 400, size, { bold: true });
    g.textAlign = "left";
    g.fillStyle = COLORS.barBack;
    g.fillRect(x, y + row * 0.68, right - x, 8);
    g.fillStyle = COLORS.bar;
    g.fillRect(x, y + row * 0.68, (right - x) * p, 8);
    y += row;
  }
  texts(y + 30);
  return canvas;
}

/** The smallest PDF file that shows one picture on an A4 page. */
function pdfOf(jpeg: ArrayBuffer): Blob {
  const parts: (string | ArrayBuffer)[] = [];
  const offsets: number[] = [];
  let length = 0;
  const add = (part: string | ArrayBuffer) => {
    parts.push(part);
    length += typeof part === "string" ? part.length : part.byteLength; // the texts here are plain ASCII
  };
  const object = (...body: (string | ArrayBuffer)[]) => {
    offsets.push(length);
    add(`${offsets.length} 0 obj\n`);
    body.forEach(add);
    add("\nendobj\n");
  };
  const drawing = `q ${A4_POINTS.replace(" ", " 0 0 ")} 0 0 cm /Page Do Q`;

  add("%PDF-1.4\n");
  object("<< /Type /Catalog /Pages 2 0 R >>");
  object("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  object(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4_POINTS}] /Resources << /XObject << /Page 5 0 R >> >> /Contents 4 0 R >>`);
  object(`<< /Length ${drawing.length} >>\nstream\n${drawing}\nendstream`);
  object(`<< /Type /XObject /Subtype /Image /Width ${PAGE.width} /Height ${PAGE.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.byteLength} >>\nstream\n`,
    jpeg, "\nendstream");
  object("<< /Title (AmStaff litter: predicted puppy colors) >>");
  const table = length;
  add(`xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n`);
  offsets.forEach(offset => add(`${String(offset).padStart(10, "0")} 00000 n \n`));
  add(`trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${table}\n%%EOF\n`);
  return new Blob(parts, { type: "application/pdf" });
}

export async function downloadLitterPdf(data: LitterPdfData): Promise<void> {
  const canvas = await drawPage(data);
  const jpeg = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/jpeg", 0.9));
  if (!jpeg) throw new Error("The browser cannot save the page.");
  const url = URL.createObjectURL(pdfOf(await jpeg.arrayBuffer()));
  const link = document.createElement("a");
  link.href = url;
  link.download = "amstaff-litter.pdf";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
