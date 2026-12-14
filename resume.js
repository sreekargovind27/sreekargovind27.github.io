// Opens the resume PDF in a full-window pop-up. Browsers that can't show PDFs inline
// (most phones) get the PDF in a new tab instead.
(function () {
  var PDF = "SreekarResumeUpdated.pdf";
  var dialog;

  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "resume-dialog";
    dialog.setAttribute("aria-label", "Resume");
    dialog.innerHTML =
      '<div class="resume-bar">' +
      "<strong>Resume</strong>" +
      '<a href="' + PDF + '" target="_blank" rel="noopener">Open in new tab</a>' +
      '<a href="' + PDF + '" download>Download</a>' +
      '<button class="resume-close" aria-label="Close">&times;</button>' +
      "</div>" +
      '<iframe title="Resume PDF"></iframe>';
    dialog.querySelector(".resume-close").addEventListener("click", function () { dialog.close(); });
    // Clicking the dimmed area outside the box closes it.
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    document.body.appendChild(dialog);
  }

  function open() {
    if (navigator.pdfViewerEnabled === false || !window.HTMLDialogElement) {
      window.open(PDF, "_blank", "noopener");
      return;
    }
    if (!dialog) build();
    var frame = dialog.querySelector("iframe");
    if (!frame.getAttribute("src")) frame.setAttribute("src", PDF);
    dialog.showModal();
  }

  document.querySelectorAll("[data-resume]").forEach(function (el) {
    el.addEventListener("click", function (e) { e.preventDefault(); open(); });
  });
})();
