/* Oráculo do Véu / The Oracle of the Veil — Client-side Mystical PDF Generator
 * Zero external dependencies, 100% local in the browser (no server calls, no data sent).
 * Renders high-DPI cosmic A4 pages on Canvas and packages them into a standards-compliant PDF 1.4 file.
 */
(function () {
  "use strict";

  var PAGE_W_PX = 1240;
  var PAGE_H_PX = 1754;
  var PAGE_W_PT = 595.28;
  var PAGE_H_PT = 841.89;

  var CRYSTAL_ACCENTS = {
    amethyst: { primary: "#a78bfa", secondary: "#67e8f9", glow: "rgba(139, 92, 246, 0.34)" },
    rose_quartz: { primary: "#f9a8d4", secondary: "#fde68a", glow: "rgba(236, 72, 153, 0.28)" },
    obsidian: { primary: "#818cf8", secondary: "#c4b5fd", glow: "rgba(79, 70, 229, 0.32)" },
    citrine: { primary: "#fcd34d", secondary: "#fde68a", glow: "rgba(245, 158, 11, 0.28)" },
    labradorite: { primary: "#38bdf8", secondary: "#a78bfa", glow: "rgba(56, 189, 248, 0.3)" },
    moonstone: { primary: "#cbd5ff", secondary: "#67e8f9", glow: "rgba(147, 197, 253, 0.28)" },
    jade: { primary: "#6ee7b7", secondary: "#fde68a", glow: "rgba(16, 185, 129, 0.26)" },
  };

  // Deterministic celestial star positions kept mainly in the cosmic margins & header
  var PDF_STARS = [
    [94, 112, 2.2, "#fde68a", true],
    [1148, 126, 2.5, "#67e8f9", true],
    [168, 210, 1.4, "#ffffff", false],
    [1074, 232, 1.6, "#e9d5ff", false],
    [82, 390, 1.5, "#67e8f9", false],
    [1160, 448, 1.7, "#fde68a", false],
    [102, 680, 1.9, "#e9d5ff", true],
    [1142, 740, 1.5, "#ffffff", false],
    [88, 1020, 1.6, "#67e8f9", false],
    [1154, 1090, 2.1, "#e9d5ff", true],
    [98, 1340, 1.5, "#fde68a", false],
    [1140, 1390, 1.6, "#67e8f9", false],
    [156, 1610, 2.0, "#fde68a", true],
    [1086, 1598, 2.2, "#e9d5ff", true],
    [320, 96, 1.3, "#ffffff", false],
    [920, 98, 1.4, "#67e8f9", false],
    [250, 1648, 1.3, "#67e8f9", false],
    [990, 1646, 1.4, "#ffffff", false],
    [118, 860, 1.2, "#ffffff", false],
    [1124, 910, 1.2, "#fde68a", false],
    [112, 1495, 1.4, "#e9d5ff", false],
    [1130, 1510, 1.3, "#ffffff", false],
  ];

  function drawFourPointStar(ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = r * 2.4;
    ctx.beginPath();
    for (var i = 0; i < 8; i++) {
      var ang = (i * Math.PI) / 4 - Math.PI / 2;
      var rad = i % 2 === 0 ? r : r * 0.3;
      var px = x + Math.cos(ang) * rad;
      var py = y + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawOrnamentalRule(ctx, cx, y, halfWidth, goldColor) {
    ctx.save();
    var grad = ctx.createLinearGradient(cx - halfWidth, y, cx + halfWidth, y);
    grad.addColorStop(0, "rgba(232, 201, 106, 0)");
    grad.addColorStop(0.25, "rgba(232, 201, 106, 0.45)");
    grad.addColorStop(0.5, "rgba(253, 230, 138, 0.75)");
    grad.addColorStop(0.75, "rgba(232, 201, 106, 0.45)");
    grad.addColorStop(1, "rgba(232, 201, 106, 0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.4;

    ctx.beginPath();
    ctx.moveTo(cx - halfWidth, y);
    ctx.lineTo(cx - 22, y);
    ctx.moveTo(cx + 22, y);
    ctx.lineTo(cx + halfWidth, y);
    ctx.stroke();

    drawFourPointStar(ctx, cx, y, 7.5, goldColor || "#fde68a", 0.92);
    ctx.restore();
  }

  function drawPageChrome(ctx, accent) {
    // 1. Deep nocturnal cosmic gradient background
    var bg = ctx.createLinearGradient(0, 0, 0, PAGE_H_PX);
    bg.addColorStop(0, "#100a28");
    bg.addColorStop(0.32, "#09061b");
    bg.addColorStop(0.74, "#0b0720");
    bg.addColorStop(1, "#060414");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, PAGE_W_PX, PAGE_H_PX);

    // 2. Soft top aura tinted by the chosen crystal
    var topGlow = ctx.createRadialGradient(PAGE_W_PX / 2, 180, 20, PAGE_W_PX / 2, 220, 660);
    topGlow.addColorStop(0, accent.glow);
    topGlow.addColorStop(0.55, "rgba(42, 24, 92, 0.16)");
    topGlow.addColorStop(1, "rgba(5, 4, 18, 0)");
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, PAGE_W_PX, PAGE_H_PX);

    // Subtle bottom cyan/amethyst mist
    var botGlow = ctx.createRadialGradient(PAGE_W_PX / 2, PAGE_H_PX - 150, 10, PAGE_W_PX / 2, PAGE_H_PX - 150, 560);
    botGlow.addColorStop(0, "rgba(103, 232, 249, 0.10)");
    botGlow.addColorStop(0.6, "rgba(139, 92, 246, 0.08)");
    botGlow.addColorStop(1, "rgba(5, 4, 18, 0)");
    ctx.fillStyle = botGlow;
    ctx.fillRect(0, 0, PAGE_W_PX, PAGE_H_PX);

    // 3. Delicate margin stars
    for (var i = 0; i < PDF_STARS.length; i++) {
      var st = PDF_STARS[i];
      if (st[4]) {
        drawFourPointStar(ctx, st[0], st[1], st[2] * 3.1, st[3], 0.78);
      } else {
        ctx.save();
        ctx.globalAlpha = 0.72;
        ctx.fillStyle = st[3];
        ctx.shadowColor = st[3];
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(st[0], st[1], st[2], 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 4. Double golden/lavender frame with mystical corner sparkles
    ctx.save();
    ctx.strokeStyle = "rgba(232, 201, 106, 0.42)";
    ctx.lineWidth = 1.6;
    drawRoundedRect(ctx, 48, 48, PAGE_W_PX - 96, PAGE_H_PX - 96, 22);
    ctx.stroke();

    ctx.strokeStyle = "rgba(196, 181, 253, 0.22)";
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, 62, 62, PAGE_W_PX - 124, PAGE_H_PX - 124, 16);
    ctx.stroke();
    ctx.restore();

    var corners = [
      [62, 62],
      [PAGE_W_PX - 62, 62],
      [62, PAGE_H_PX - 62],
      [PAGE_W_PX - 62, PAGE_H_PX - 62],
    ];
    for (var c = 0; c < corners.length; c++) {
      drawFourPointStar(ctx, corners[c][0], corners[c][1], 8.5, "#fde68a", 0.88);
    }
  }

  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || "").trim().split(/\s+/);
    var lines = [];
    var current = "";
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (!w) continue;
      var test = current ? current + " " + w : w;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        if (current) lines.push(current);
        // Handle unusually long unbroken tokens safely
        if (ctx.measureText(w).width > maxWidth) {
          var chunk = "";
          for (var j = 0; j < w.length; j++) {
            var nextChunk = chunk + w.charAt(j);
            if (ctx.measureText(nextChunk).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = w.charAt(j);
            } else {
              chunk = nextChunk;
            }
          }
          current = chunk;
        } else {
          current = w;
        }
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function formatReadingDate(date, lang) {
    var d = date instanceof Date ? date : new Date();
    try {
      return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }).format(d);
    } catch (_err) {
      return d.toISOString().slice(0, 10);
    }
  }

  function dataUrlToBytes(dataUrl) {
    var idx = dataUrl.indexOf(",");
    var b64 = dataUrl.slice(idx + 1);
    var bin = window.atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i) & 0xff;
    }
    return out;
  }

  function asciiBytes(str) {
    var out = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) {
      out[i] = str.charCodeAt(i) & 0xff;
    }
    return out;
  }

  function buildPdfBlobFromJpegs(jpegByteArrays) {
    var parts = [];
    var offset = 0;
    var offsets = [0]; // object 0 is the free entry

    function pushBytes(arr) {
      parts.push(arr);
      offset += arr.length;
    }
    function pushStr(str) {
      pushBytes(asciiBytes(str));
    }

    pushStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

    var pageCount = jpegByteArrays.length;
    var kidsRefs = [];
    for (var p = 0; p < pageCount; p++) {
      kidsRefs.push((5 + p * 3) + " 0 R");
    }

    // Object 1: Catalog
    offsets.push(offset);
    pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    // Object 2: Pages
    offsets.push(offset);
    pushStr("2 0 obj\n<< /Type /Pages /Kids [" + kidsRefs.join(" ") + "] /Count " + pageCount + " >>\nendobj\n");

    // Objects per page: Image (3+3i), Content (4+3i), Page (5+3i)
    for (var i = 0; i < pageCount; i++) {
      var imgBytes = jpegByteArrays[i];
      var imgId = 3 + i * 3;
      var contentId = 4 + i * 3;
      var pageId = 5 + i * 3;

      offsets.push(offset);
      pushStr(
        imgId + " 0 obj\n" +
        "<< /Type /XObject /Subtype /Image /Width " + PAGE_W_PX + " /Height " + PAGE_H_PX +
        " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + imgBytes.length + " >>\n" +
        "stream\n"
      );
      pushBytes(imgBytes);
      pushStr("\nendstream\nendobj\n");

      var contentStream =
        "q " + PAGE_W_PT.toFixed(2) + " 0 0 " + PAGE_H_PT.toFixed(2) + " 0 0 cm /Im0 Do Q\n";
      offsets.push(offset);
      pushStr(
        contentId + " 0 obj\n" +
        "<< /Length " + contentStream.length + " >>\n" +
        "stream\n" + contentStream + "endstream\nendobj\n"
      );

      offsets.push(offset);
      pushStr(
        pageId + " 0 obj\n" +
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + PAGE_W_PT.toFixed(2) + " " + PAGE_H_PT.toFixed(2) + "]" +
        " /Resources << /XObject << /Im0 " + imgId + " 0 R >> >> /Contents " + contentId + " 0 R >>\n" +
        "endobj\n"
      );
    }

    var xrefOffset = offset;
    pushStr("xref\n0 " + offsets.length + "\n");
    pushStr("0000000000 65535 f \n");
    for (var o = 1; o < offsets.length; o++) {
      var padded = String(offsets[o]).padStart(10, "0");
      pushStr(padded + " 00000 n \n");
    }
    pushStr(
      "trailer\n<< /Size " + offsets.length + " /Root 1 0 R >>\n" +
      "startxref\n" + xrefOffset + "\n%%EOF\n"
    );

    return new Blob(parts, { type: "application/pdf" });
  }

  function buildReadingPdf(options) {
    var lang = options.lang === "en" ? "en" : "pt";
    var accent = CRYSTAL_ACCENTS[options.crystalKey] || CRYSTAL_ACCENTS.amethyst;
    var brandTitle = lang === "en" ? "THE ORACLE OF THE VEIL" : "ORÁCULO DO VÉU";
    var dateStr = formatReadingDate(options.createdAt, lang);
    var crystalLabel = options.crystalLabel || "";
    var categoryLabel = options.categoryLabel || "";
    var userName = (options.userName || "").trim();
    var forPrefix = options.forPrefix || (lang === "en" ? "For" : "Para");
    var thanksText = options.thanksText || "";
    var pageLabelTpl = options.pageLabelTpl || (lang === "en" ? "Page {current} of {total}" : "Página {current} de {total}");
    var readingText = String(options.reading || "").trim();

    var ready = (document.fonts && document.fonts.ready)
      ? document.fonts.ready.catch(function () {})
      : Promise.resolve();

    return ready.then(function () {
      // Measure & paginate all paragraphs first using a scratch canvas
      var scratch = document.createElement("canvas");
      scratch.width = PAGE_W_PX;
      scratch.height = PAGE_H_PX;
      var sctx = scratch.getContext("2d");

      var bodyMarginX = 148;
      var bodyMaxW = PAGE_W_PX - bodyMarginX * 2;
      var bodyFontSize = 31;
      var lineHeight = 47;
      var paraGap = 24;

      sctx.font = '500 ' + bodyFontSize + 'px "EB Garamond", Garamond, Georgia, serif';

      var rawParagraphs = readingText.split(/\n\s*\n/).map(function (p) {
        return p.replace(/\s+/g, " ").trim();
      }).filter(Boolean);

      var blocks = rawParagraphs.map(function (para) {
        return wrapLines(sctx, para, bodyMaxW);
      });

      // Layout constants
      var firstPageBodyTop = 442;
      var nextPageBodyTop = 216;
      var regularPageBodyBottom = PAGE_H_PX - 165;
      var finalPageBodyBottom = PAGE_H_PX - 310;

      // Distribute lines into pages (ensuring the last page leaves room for the gratitude footer)
      var pages = [];
      var curLines = [];
      var curY = firstPageBodyTop;

      function pushPage() {
        pages.push(curLines);
        curLines = [];
        curY = nextPageBodyTop;
      }

      for (var b = 0; b < blocks.length; b++) {
        var lines = blocks[b];
        if (b > 0 && curLines.length > 0) {
          if (curY + paraGap + lineHeight > regularPageBodyBottom) {
            pushPage();
          } else {
            curLines.push({ type: "gap" });
            curY += paraGap;
          }
        }
        for (var l = 0; l < lines.length; l++) {
          if (curY + lineHeight > regularPageBodyBottom && curLines.length > 0) {
            pushPage();
          }
          curLines.push({ type: "line", text: lines[l] });
          curY += lineHeight;
        }
      }
      if (curLines.length > 0 || pages.length === 0) {
        pages.push(curLines);
      }

      // If the last page's content runs too close to the gratitude footer, spill trailing lines onto a clean final page
      function measureItemsHeight(items) {
        var h = 0;
        for (var k = 0; k < items.length; k++) {
          h += items[k].type === "gap" ? paraGap : lineHeight;
        }
        return h;
      }

      var lastIdx = pages.length - 1;
      var lastTop = lastIdx === 0 ? firstPageBodyTop : nextPageBodyTop;
      if (lastTop + measureItemsHeight(pages[lastIdx]) > finalPageBodyBottom) {
        var lastItems = pages[lastIdx];
        var keep = [];
        var spill = [];
        var yCheck = lastTop;
        for (var m = 0; m < lastItems.length; m++) {
          var step = lastItems[m].type === "gap" ? paraGap : lineHeight;
          if (yCheck + step <= regularPageBodyBottom && spill.length === 0 && m < lastItems.length - 2) {
            keep.push(lastItems[m]);
            yCheck += step;
          } else {
            if (spill.length === 0 && lastItems[m].type === "gap") continue;
            spill.push(lastItems[m]);
          }
        }
        if (keep.length > 0 && spill.length > 0) {
          pages[lastIdx] = keep;
          pages.push(spill);
        }
      }

      // Render each page to JPEG
      var totalPages = pages.length;
      var jpegPages = [];

      for (var pIdx = 0; pIdx < totalPages; pIdx++) {
        var canvas = document.createElement("canvas");
        canvas.width = PAGE_W_PX;
        canvas.height = PAGE_H_PX;
        var ctx = canvas.getContext("2d");

        drawPageChrome(ctx, accent);

        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";

        if (pIdx === 0) {
          // Sigil
          ctx.fillStyle = "#fde68a";
          ctx.font = '400 28px Georgia, "Times New Roman", serif';
          ctx.fillText("☽   ✧   ☾", PAGE_W_PX / 2, 134);

          // Main Brand Title
          ctx.save();
          ctx.fillStyle = "#f7f2ff";
          ctx.shadowColor = accent.primary;
          ctx.shadowBlur = 18;
          ctx.font = '700 46px Cinzel, "Palatino Linotype", Georgia, serif';
          ctx.fillText(brandTitle, PAGE_W_PX / 2, 196);
          ctx.restore();

          // Date
          ctx.fillStyle = "rgba(232, 223, 210, 0.82)";
          ctx.font = 'italic 400 25px "EB Garamond", Garamond, Georgia, serif';
          ctx.fillText(dateStr, PAGE_W_PX / 2, 240);

          // Ornamental golden divider
          drawOrnamentalRule(ctx, PAGE_W_PX / 2, 274, 300, "#fde68a");

          // Metadata badge pill (Crystal · Area · Optional Name)
          var metaItems = [];
          if (crystalLabel) metaItems.push("✦ " + crystalLabel);
          if (categoryLabel) metaItems.push(categoryLabel);
          if (userName) metaItems.push(forPrefix + " " + userName);
          var metaText = metaItems.join("   ·   ");

          ctx.font = '600 22px Cinzel, "Palatino Linotype", Georgia, serif';
          var pillW = Math.min(PAGE_W_PX - 210, Math.max(460, ctx.measureText(metaText).width + 92));
          var pillH = 62;
          var pillX = (PAGE_W_PX - pillW) / 2;
          var pillY = 310;

          ctx.save();
          var pillBg = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY + pillH);
          pillBg.addColorStop(0, "rgba(42, 28, 86, 0.62)");
          pillBg.addColorStop(1, "rgba(18, 14, 42, 0.72)");
          ctx.fillStyle = pillBg;
          drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 31);
          ctx.fill();
          ctx.strokeStyle = "rgba(232, 201, 106, 0.44)";
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = "#f4ecff";
          ctx.fillText(metaText, PAGE_W_PX / 2, pillY + 39, pillW - 44);
        } else {
          // Compact header on continuation pages
          ctx.fillStyle = "rgba(253, 230, 138, 0.85)";
          ctx.font = '600 22px Cinzel, "Palatino Linotype", Georgia, serif';
          ctx.fillText("☽   " + brandTitle + "   ☾", PAGE_W_PX / 2, 128);
          drawOrnamentalRule(ctx, PAGE_W_PX / 2, 158, 220, "#fde68a");
        }

        // Draw body text lines
        ctx.textAlign = "left";
        ctx.fillStyle = "#f5efe6";
        ctx.font = '500 ' + bodyFontSize + 'px "EB Garamond", Garamond, Georgia, serif';

        var y = pIdx === 0 ? firstPageBodyTop : nextPageBodyTop;
        var items = pages[pIdx];
        for (var t = 0; t < items.length; t++) {
          if (items[t].type === "gap") {
            y += paraGap;
          } else {
            ctx.fillText(items[t].text, bodyMarginX, y);
            y += lineHeight;
          }
        }

        // Footer
        ctx.textAlign = "center";
        var isLastPage = pIdx === totalPages - 1;
        if (isLastPage) {
          drawOrnamentalRule(ctx, PAGE_W_PX / 2, PAGE_H_PX - 252, 280, "#fde68a");

          ctx.fillStyle = "#ede2ff";
          ctx.font = 'italic 500 26px "EB Garamond", Garamond, Georgia, serif';
          var thanksLines = wrapLines(ctx, thanksText, PAGE_W_PX - 260);
          var ty = PAGE_H_PX - 202;
          for (var tl = 0; tl < thanksLines.length; tl++) {
            ctx.fillText(thanksLines[tl], PAGE_W_PX / 2, ty + tl * 36);
          }

          ctx.fillStyle = "rgba(253, 230, 138, 0.78)";
          ctx.font = '600 18px Cinzel, "Palatino Linotype", Georgia, serif';
          ctx.fillText("☽ ✧ ☾   oraculodoveu.com", PAGE_W_PX / 2, PAGE_H_PX - 102);
        }

        if (totalPages > 1) {
          ctx.fillStyle = "rgba(232, 223, 210, 0.56)";
          ctx.font = '400 18px "EB Garamond", Garamond, Georgia, serif';
          var pageLabel = pageLabelTpl
            .replace("{current}", String(pIdx + 1))
            .replace("{total}", String(totalPages));
          ctx.fillText(pageLabel, PAGE_W_PX / 2, PAGE_H_PX - 76);
        }

        var jpegUrl = canvas.toDataURL("image/jpeg", 0.92);
        jpegPages.push(dataUrlToBytes(jpegUrl));
      }

      var blob = buildPdfBlobFromJpegs(jpegPages);
      var isoDate = (options.createdAt instanceof Date ? options.createdAt : new Date())
        .toISOString()
        .slice(0, 10);
      var filename = (lang === "en" ? "oracle-of-the-veil-" : "oraculo-do-veu-") + isoDate + ".pdf";
      return { blob: blob, filename: filename, dateStr: dateStr, pageCount: totalPages };
    });
  }

  window.ORACLE_PDF = {
    buildReadingPdf: buildReadingPdf,
    formatReadingDate: formatReadingDate,
  };
})();
