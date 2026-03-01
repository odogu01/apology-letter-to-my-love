document.addEventListener("DOMContentLoaded", function () {
  var envelope = document.getElementById("envelope");
  var btn_open = document.getElementById("open");
  var btn_reset = document.getElementById("reset");

  envelope.addEventListener("click", function () {
    openEnvelope();
  });

  btn_open.addEventListener("click", function () {
    openEnvelope();
  });

  btn_reset.addEventListener("click", function () {
    closeEnvelope();
  });

  function openEnvelope() {
    envelope.classList.add("open");
    envelope.classList.remove("close");
  }

  function closeEnvelope() {
    envelope.classList.add("close");
    envelope.classList.remove("open");
  }
});
