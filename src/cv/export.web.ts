// Web: the browser prints the same HTML; the user picks "Save as PDF" in the dialog.
export async function sharePdf(html: string, _name: string, _title: string) {
  const frame = document.createElement('iframe');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  document.body.appendChild(frame);
  try {
    const doc = frame.contentDocument!;
    doc.open();
    doc.write(html);
    doc.close();
    await new Promise((r) => setTimeout(r, 250));
    frame.contentWindow!.focus();
    frame.contentWindow!.print();
  } finally {
    setTimeout(() => frame.remove(), 60000);
  }
}

// The web never writes a file.
export function clearSharedFiles() {}
