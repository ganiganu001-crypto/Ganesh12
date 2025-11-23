// When the "Download Resume" button is clicked, download your PDF file
document.addEventListener("DOMContentLoaded", function() {
  const downloadBtn = document.getElementById("downloadBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", function(e) {
      e.preventDefault();
      const link = document.createElement("a");
      link.href = "ganesh_resume1.pdf"; // PDF file should be in the same folder
      link.download = "Ganesh_Salunke_Resume.pdf";
      link.click();
    });
  }
});
