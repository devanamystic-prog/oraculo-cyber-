/* Oráculo do Véu / The Oracle of the Veil — Client-side Mystical PDF Generator
 * Zero external dependencies, 100% local in the browser (no server calls, no data sent).
 * Mobile-friendly 9:16 vertical layout (1080x1920 px / 432x768 pt) with large legible serif type.
 */
(function () {
  "use strict";

  var PAGE_W_PX = 1080;
  var PAGE_H_PX = 1920;
  var PAGE_W_PT = 432;
  var PAGE_H_PT = 768;

  var CRYSTAL_ACCENTS = {
    amethyst: { primary: "#a78bfa", secondary: "#67e8f9", glow: "rgba(139, 92, 246, 0.34)" },
    rose_quartz: { primary: "#f9a8d4", secondary: "#fde68a", glow: "rgba(236, 72, 153, 0.28)" },
    obsidian: { primary: "#818cf8", secondary: "#c4b5fd", glow: "rgba(79, 70, 229, 0.32)" },
    citrine: { primary: "#fcd34d", secondary: "#fde68a", glow: "rgba(245, 158, 11, 0.28)" },
    labradorite: { primary: "#38bdf8", secondary: "#a78bfa", glow: "rgba(56, 189, 248, 0.3)" },
    moonstone: { primary: "#cbd5ff", secondary: "#67e8f9", glow: "rgba(147, 197, 253, 0.28)" },
    jade: { primary: "#6ee7b7", secondary: "#fde68a", glow: "rgba(16, 185, 129, 0.26)" },
  };

  // Deterministic celestial star positions kept in the cosmic margins & header (1080x1920)
  var PDF_STARS = [
    [82, 112, 2.3, "#fde68a", true],
    [998, 126, 2.6, "#67e8f9", true],
    [152, 222, 1.5, "#ffffff", false],
    [930, 244, 1.7, "#e9d5ff", false],
    [72, 430, 1.6, "#67e8f9", false],
    [1008, 492, 1.8, "#fde68a", false],
    [86, 750, 2.0, "#e9d5ff", true],
    [994, 820, 1.6, "#ffffff", false],
    [74, 1120, 1.7, "#67e8f9", false],
    [1004, 1190, 2.2, "#e9d5ff", true],
    [84, 1470, 1.6, "#fde68a", false],
    [994, 1525, 1.7, "#67e8f9", false],
    [136, 1770, 2.1, "#fde68a", true],
    [944, 1756, 2.3, "#e9d5ff", true],
    [276, 98, 1.4, "#ffffff", false],
    [804, 100, 1.5, "#67e8f9", false],
    [220, 1810, 1.4, "#67e8f9", false],
    [860, 1808, 1.5, "#ffffff", false],
    [94, 945, 1.3, "#ffffff", false],
    [986, 995, 1.3, "#fde68a", false],
    [92, 1630, 1.5, "#e9d5ff", false],
    [988, 1650, 1.4, "#ffffff", false],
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
    grad.addColorStop(0.5, "rgba(253, 230, 138, 0.78)");
    grad.addColorStop(0.75, "rgba(232, 201, 106, 0.45)");
    grad.addColorStop(1, "rgba(232, 201, 106, 0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.6;

    ctx.beginPath();
    ctx.moveTo(cx - halfWidth, y);
    ctx.lineTo(cx - 24, y);
    ctx.moveTo(cx + 24, y);
    ctx.lineTo(cx + halfWidth, y);
    ctx.stroke();

    drawFourPointStar(ctx, cx, y, 8.5, goldColor || "#fde68a", 0.94);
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
    var topGlow = ctx.createRadialGradient(PAGE_W_PX / 2, 200, 20, PAGE_W_PX / 2, 250, 620);
    topGlow.addColorStop(0, accent.glow);
    topGlow.addColorStop(0.55, "rgba(42, 24, 92, 0.16)");
    topGlow.addColorStop(1, "rgba(5, 4, 18, 0)");
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, PAGE_W_PX, PAGE_H_PX);

    // Subtle bottom cyan/amethyst mist
    var botGlow = ctx.createRadialGradient(PAGE_W_PX / 2, PAGE_H_PX - 170, 10, PAGE_W_PX / 2, PAGE_H_PX - 170, 540);
    botGlow.addColorStop(0, "rgba(103, 232, 249, 0.11)");
    botGlow.addColorStop(0.6, "rgba(139, 92, 246, 0.08)");
    botGlow.addColorStop(1, "rgba(5, 4, 18, 0)");
    ctx.fillStyle = botGlow;
    ctx.fillRect(0, 0, PAGE_W_PX, PAGE_H_PX);

    // 3. Delicate margin stars
    for (var i = 0; i < PDF_STARS.length; i++) {
      var st = PDF_STARS[i];
      if (st[4]) {
        drawFourPointStar(ctx, st[0], st[1], st[2] * 3.2, st[3], 0.8);
      } else {
        ctx.save();
        ctx.globalAlpha = 0.74;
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
    ctx.strokeStyle = "rgba(232, 201, 106, 0.44)";
    ctx.lineWidth = 1.8;
    drawRoundedRect(ctx, 40, 40, PAGE_W_PX - 80, PAGE_H_PX - 80, 24);
    ctx.stroke();

    ctx.strokeStyle = "rgba(196, 181, 253, 0.24)";
    ctx.lineWidth = 1.1;
    drawRoundedRect(ctx, 54, 54, PAGE_W_PX - 108, PAGE_H_PX - 108, 18);
    ctx.stroke();
    ctx.restore();

    var corners = [
      [54, 54],
      [PAGE_W_PX - 54, 54],
      [54, PAGE_H_PX - 54],
      [PAGE_W_PX - 54, PAGE_H_PX - 54],
    ];
    for (var c = 0; c < corners.length; c++) {
      drawFourPointStar(ctx, corners[c][0], corners[c][1], 9, "#fde68a", 0.9);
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
      var scratch = document.createElement("canvas");
      scratch.width = PAGE_W_PX;
      scratch.height = PAGE_H_PX;
      var sctx = scratch.getContext("2d");

      // Prepare metadata badge lines (1 or 2 clean lines so it never cramps on 9:16 mobile screen)
      var primaryMeta = [];
      if (crystalLabel) primaryMeta.push("✦ " + crystalLabel);
      if (categoryLabel) primaryMeta.push(categoryLabel);
      var singleMetaLine = primaryMeta.slice();
      if (userName) singleMetaLine.push(forPrefix + " " + userName);

      sctx.font = '600 26px Cinzel, "Palatino Linotype", Georgia, serif';
      var singleText = singleMetaLine.join("  ·  ");
      var pillMaxInnerW = PAGE_W_PX - 230;
      var metaLines;
      if (!userName || sctx.measureText(singleText).width <= pillMaxInnerW) {
        metaLines = [singleText];
      } else {
        metaLines = [primaryMeta.join("  ·  "), forPrefix + " " + userName];
      }

      var pillY = 324;
      var pillH = metaLines.length > 1 ? 106 : 70;

      // Mobile-first large, effortless reading typography
      var bodyMarginX = 98;
      var bodyMaxW = PAGE_W_PX - bodyMarginX * 2;
      var bodyFontSize = 44;
      var lineHeight = 66;
      var paraGap = 32;

      sctx.font = '500 ' + bodyFontSize + 'px "EB Garamond", Garamond, Georgia, serif';

      var rawParagraphs = readingText.split(/\n\s*\n/).map(function (p) {
        return p.replace(/\s+/g, " ").trim();
      }).filter(Boolean);

      var blocks = rawParagraphs.map(function (para) {
        return wrapLines(sctx, para, bodyMaxW);
      });

      var firstPageBodyTop = pillY + pillH + 78;
      var nextPageBodyTop = 248;
      var regularPageBodyBottom = PAGE_H_PX - 170;
      var finalPageBodyBottom = PAGE_H_PX - 385;

      // Distribute paragraphs & lines cleanly across as many pages as needed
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
          var minIntroLines = Math.min(2, lines.length);
          if (curY + paraGap + lineHeight * minIntroLines > regularPageBodyBottom) {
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

      // Ensure the final page always has breathing room for the gratitude footer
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

      // Render each 9:16 page to high-quality JPEG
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
          ctx.font = '400 32px Georgia, "Times New Roman", serif';
          ctx.fillText("☽   ✧   ☾", PAGE_W_PX / 2, 134);

          // Main Brand Title
          ctx.save();
          ctx.fillStyle = "#f7f2ff";
          ctx.shadowColor = accent.primary;
          ctx.shadowBlur = 20;
          ctx.font = '700 50px Cinzel, "Palatino Linotype", Georgia, serif';
          ctx.fillText(brandTitle, PAGE_W_PX / 2, 202, PAGE_W_PX - 150);
          ctx.restore();

          // Date
          ctx.fillStyle = "rgba(232, 223, 210, 0.85)";
          ctx.font = 'italic 400 31px "EB Garamond", Garamond, Georgia, serif';
          ctx.fillText(dateStr, PAGE_W_PX / 2, 250);

          // Ornamental golden divider
          drawOrnamentalRule(ctx, PAGE_W_PX / 2, 290, 270, "#fde68a");

          // Metadata badge pill (Crystal · Area · Optional Name)
          ctx.font = '600 26px Cinzel, "Palatino Linotype", Georgia, serif';
          var widestMeta = 0;
          for (var ml = 0; ml < metaLines.length; ml++) {
            widestMeta = Math.max(widestMeta, ctx.measureText(metaLines[ml]).width);
          }
          var pillW = Math.min(PAGE_W_PX - 164, Math.max(460, widestMeta + 84));
          var pillX = (PAGE_W_PX - pillW) / 2;

          ctx.save();
          var pillBg = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY + pillH);
          pillBg.addColorStop(0, "rgba(42, 28, 86, 0.64)");
          pillBg.addColorStop(1, "rgba(18, 14, 42, 0.74)");
          ctx.fillStyle = pillBg;
          drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 34);
          ctx.fill();
          ctx.strokeStyle = "rgba(232, 201, 106, 0.46)";
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = "#f4ecff";
          if (metaLines.length === 1) {
            ctx.fillText(metaLines[0], PAGE_W_PX / 2, pillY + 44, pillW - 44);
          } else {
            ctx.fillText(metaLines[0], PAGE_W_PX / 2, pillY + 44, pillW - 44);
            ctx.fillStyle = "#fde68a";
            ctx.fillText(metaLines[1], PAGE_W_PX / 2, pillY + 84, pillW - 44);
          }
        } else {
          // Compact header on continuation pages
          ctx.fillStyle = "rgba(253, 230, 138, 0.88)";
          ctx.font = '600 26px Cinzel, "Palatino Linotype", Georgia, serif';
          ctx.fillText("☽   " + brandTitle + "   ☾", PAGE_W_PX / 2, 132, PAGE_W_PX - 150);
          drawOrnamentalRule(ctx, PAGE_W_PX / 2, 168, 220, "#fde68a");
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
          drawOrnamentalRule(ctx, PAGE_W_PX / 2, PAGE_H_PX - 332, 260, "#fde68a");

          ctx.fillStyle = "#efe4ff";
          ctx.font = 'italic 500 34px "EB Garamond", Garamond, Georgia, serif';
          var thanksLines = wrapLines(ctx, thanksText, PAGE_W_PX - 200);
          var ty = PAGE_H_PX - 270;
          for (var tl = 0; tl < thanksLines.length; tl++) {
            ctx.fillText(thanksLines[tl], PAGE_W_PX / 2, ty + tl * 46);
          }

          ctx.fillStyle = "rgba(253, 230, 138, 0.82)";
          ctx.font = '600 22px Cinzel, "Palatino Linotype", Georgia, serif';
          ctx.fillText("☽ ✧ ☾   oraculodoveu.com", PAGE_W_PX / 2, PAGE_H_PX - 118);
        }

        if (totalPages > 1) {
          ctx.fillStyle = "rgba(232, 223, 210, 0.62)";
          ctx.font = '400 22px "EB Garamond", Garamond, Georgia, serif';
          var pageLabel = pageLabelTpl
            .replace("{current}", String(pIdx + 1))
            .replace("{total}", String(totalPages));
          ctx.fillText(pageLabel, PAGE_W_PX / 2, PAGE_H_PX - 82);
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
